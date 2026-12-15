import {getNodeValue, Node, ParseError, parseTree} from 'jsonc-parser';
import {UserContext} from '../core/context';
import {LoadedScalarSnapshot} from '../core/loaded-scalar-snapshot';
import {entityVersion} from '../core/mutation-version';
import {ObjectReferenceError, ObjectReferenceErrorCode} from '../core/object-reference';
import {JsonFieldNamingProfile} from '../core/object-location';
import {createWireEntityMetadata, normalizeWireInput, WireEntityMetadata} from '../core/wire-fields';
import type {EntitySchema, RelationSchema} from '../sql/core';

const REF = '_secureDocRef';
type Bag = Record<string, unknown>;
type InputMode = 'existing' | 'create' | 'either';
export type ReferenceInputPolicy = InputMode | ((ksmlType: string, path: string) => InputMode);
interface GeneratedEntity {
  isLoaded(field: string): boolean;
  toJSON(): Bag;
}
interface GeneratedType<T extends GeneratedEntity> {
  readonly __teaqlFields: Readonly<Record<string, {readonly member: string; readonly model: string}>>;
  fromRecord(record: Bag): T;
}
type ReadState = {context: UserContext; policy: ReferenceInputPolicy};
type WriteState = {context: UserContext; active: Set<object>};
export interface ProtectedJsonShape<T> {
  encode(value: T, state: WriteState, path: string): unknown;
  decode(node: Node, state: ReadState, path: string): T;
}

function fail(code: ObjectReferenceErrorCode, path: string): never {
  throw new ObjectReferenceError(code, path);
}
function child(path: string, key: string): string {
  return path + '/' + key.replace(/~/g, '~0').replace(/\//g, '~1');
}
function at<T>(path: string, fallback: ObjectReferenceErrorCode, work: () => T): T {
  try { return work(); }
  catch (e) { return fail(e instanceof ObjectReferenceError ? e.code : fallback, path); }
}
function members(node: Node, path: string): [string, Node][] {
  if (node.type !== 'object') fail('REFERENCE_INPUT_MODE', path);
  return (node.children ?? []).map(property => {
    const [key, value] = property.children!;
    return [key.value, value];
  });
}
export function protectedList<T>(shape: ProtectedJsonShape<T>): ProtectedJsonShape<T[]> {
  return {
    encode(values, state, path) {
      if (!Array.isArray(values)) fail('REFERENCE_INPUT_MODE', path);
      return values.map((value, i) => shape.encode(value, state, child(path, String(i))));
    },
    decode(node, state, path) {
      if (node.type !== 'array') fail('REFERENCE_INPUT_MODE', path);
      return (node.children ?? []).map((value, i) => shape.decode(value, state, child(path, String(i))));
    },
  };
}

/** A DTO declares just its typed members. Its remaining business JSON stays opaque. */
export function protectedDto<T extends object>(fields: Partial<{[K in keyof T]: ProtectedJsonShape<NonNullable<T[K]>>}>): ProtectedJsonShape<T> {
  const shapes = new Map<string, ProtectedJsonShape<any>>(Object.entries(fields));
  return {
    encode(dto, state, path) {
      return Object.fromEntries(Object.entries(dto).map(([name, value]) => {
        const shape = shapes.get(name);
        return [name, shape && value != null ? shape.encode(value, state, child(path, name)) : value];
      }));
    },
    decode(node, state, path) {
      const seen = new Set<string>();
      return Object.fromEntries(members(node, path).map(([name, value]) => {
        const shape = shapes.get(name);
        if (shape && seen.has(name)) fail('REFERENCE_DUPLICATE_MEMBER', child(path, name));
        seen.add(name);
        return [name, shape && value.type !== 'null' ? shape.decode(value, state, child(path, name)) : getNodeValue(value)];
      })) as T;
    },
  };
}

export function writeProtectedJson<T>(context: UserContext, shape: ProtectedJsonShape<T>, value: T): string {
  if (!context?.objectReferenceCodec) fail('REFERENCE_UNAVAILABLE', '');
  return JSON.stringify(shape.encode(value, {context, active: new Set()}, ''));
}
export function readProtectedJson<T>(context: UserContext, shape: ProtectedJsonShape<T>, text: string,
  policy: ReferenceInputPolicy = 'existing'): T {
  if (!context?.objectReferenceCodec) fail('REFERENCE_UNAVAILABLE', '');
  const errors: ParseError[] = [];
  const node = parseTree(text, errors, {disallowComments: true, allowTrailingComma: false});
  if (!node || errors.length) fail('REFERENCE_INVALID', '');
  return shape.decode(node, {context, policy}, '');
}

/** Compose once from generated types and their existing schema. Relations resolve lazily for cyclic models. */
export class ObjectReferenceModels {
  private readonly types = new Map<string, ProtectedJsonShape<GeneratedEntity>>();
  private readonly ksmlTypes = new Set<string>();

  register<T extends GeneratedEntity>(nativeType: string, ksmlType: string, model: GeneratedType<T>, schema: EntitySchema,
    profile: JsonFieldNamingProfile = 'camelCase', aliases: Readonly<Record<string, readonly string[]>> = {}): ProtectedJsonShape<T> {
    if (!ksmlType || this.types.has(nativeType) || this.ksmlTypes.has(ksmlType)) fail('REFERENCE_CONFIGURATION', '');
    const fields = Object.values(model.__teaqlFields);
    const metadata = createWireEntityMetadata(ksmlType, fields.map(f => f.model), profile, aliases);
    const native = new Map(fields.map(f => [f.model, f.member]));
    const canonical = new Map(fields.map(f => [f.member, f.model]));
    const raw = this.identityNames(metadata);
    for (const field of fields) {
      const meta = metadata.fields[field.model];
      if ([field.member, field.model, meta.wireName, ...meta.aliases].includes(REF)) fail('REFERENCE_FIELD_COLLISION', '');
    }
    if (!native.has('id') || !native.has('version')) fail('REFERENCE_CONFIGURATION', '');
    const related = (name: string): RelationSchema | undefined =>
      schema.relations && Object.prototype.hasOwnProperty.call(schema.relations, name) ? schema.relations[name] : undefined;
    const relationShape = (rel: RelationSchema, path: string) => {
      const target = this.types.get(rel.targetEntity);
      if (!target) fail('REFERENCE_CONFIGURATION', path);
      return rel.many ? protectedList(target) : target;
    };
    const shape: ProtectedJsonShape<T> = {
      encode(value, state, path) {
        if (!value || typeof value.toJSON !== 'function') fail('REFERENCE_INPUT_MODE', path);
        const visible = value.toJSON();
        if (Object.prototype.hasOwnProperty.call(visible, REF)) fail('REFERENCE_FIELD_COLLISION', path);
        const output: Bag = Object.create(null);
        if (LoadedScalarSnapshot.forEntity(value)?.origin !== 'creationBaseline') {
          const identity = (key: string) => value.isLoaded(native.get(key)!) ? visible[native.get(key)!] : undefined;
          const id = identity('id'), version = identity('version');
          const encodeReference = () => {
            if (id != null && version != null) {
              output[REF] = at(path, 'REFERENCE_PROTECT_FAILED', () => state.context.protectObjectReference(
                ksmlType, {id: BigInt(entityVersion(id)), version: BigInt(entityVersion(version))}));
              return;
            }
            state.context.runtimeLogger.write('WARN', 'object_reference.incomplete_identity', 'Object identity is incomplete',
              {object_type: ksmlType, instance_path: path, missing_fields: ['id', 'version'].filter(k => identity(k) == null)});
          };
          encodeReference();
        }
        if (state.active.has(value)) return output;
        state.active.add(value);
        try {
          for (const [member, item] of Object.entries(visible)) {
            const field = canonical.get(member);
            if (field === 'id' || field === 'version') continue;
            if (raw.has(member) || member === REF) fail('REFERENCE_FIELD_COLLISION', path);
            const wire = field ? metadata.fields[field].wireName : member;
            if (Object.prototype.hasOwnProperty.call(output, wire)) fail('REFERENCE_FIELD_COLLISION', path);
            const rel = related(member);
            if (!rel || item == null) { output[wire] = item; continue; }
            const nested = (value as unknown as Bag)[member];
            if (rel.many && (nested as {isLoaded?: boolean})?.isLoaded === false) continue;
            if (!rel.many && typeof nested !== 'object') {
              state.context.runtimeLogger.write('WARN', 'object_reference.incomplete_identity', 'Relation identity is incomplete',
                {object_type: rel.targetEntity, instance_path: child(path, wire), missing_fields: ['version']});
              output[wire] = {};
              continue;
            }
            output[wire] = relationShape(rel, path).encode(nested as GeneratedEntity & GeneratedEntity[], state, child(path, wire));
          }
          return output;
        } finally { state.active.delete(value); }
      },
      decode(node, state, path) {
        const entries = members(node, path);
        const identities = new Set<string>();
        let ref: Node | undefined;
        for (const [name, value] of entries) {
          const key = raw.get(name);
          if (!key && name !== REF) continue;
          const identity = key ?? REF;
          if (identities.has(identity)) fail('REFERENCE_DUPLICATE_MEMBER', path);
          identities.add(identity);
          if (name === REF) ref = value;
        }
        if (identities.has('id') || identities.has('version')) fail('REFERENCE_RAW_IDENTITY', path);
        const mode = typeof state.policy === 'function' ? state.policy(ksmlType, path) : state.policy;
        if (!['existing','create','either'].includes(mode)) fail('REFERENCE_INPUT_MODE', path);
        const record: Bag = Object.create(null);
        if (!ref && mode === 'existing') fail('REFERENCE_REQUIRED', path);
        if (ref) {
          if (ref.type !== 'string' || !ref.value.length) fail('REFERENCE_INVALID', path);
          const identity = at(path, 'REFERENCE_RESTORE_FAILED', () => state.context.restoreObjectReference(ref!.value, ksmlType));
          if (mode === 'create') fail('REFERENCE_INPUT_MODE', path);
          at(path, 'REFERENCE_RESTORE_FAILED', () => {
            record[native.get('id')!] = String(entityVersion(identity.id));
            record[native.get('version')!] = entityVersion(identity.version);
          });
        }
        const values: Record<string, Node> = Object.create(null);
        for (const [name, value] of entries) if (name !== REF) values[name] = value;
        const normalized = normalizeWireInput(values, metadata, path);
        for (const [canonicalName, input] of Object.entries(normalized.values)) {
          const member = native.get(canonicalName)!;
          const value = input as Node;
          const rel = related(member);
          const location = normalized.sourceInstancePaths[canonicalName] ?? child(path, metadata.fields[canonicalName].wireName);
          record[member] = rel && value.type !== 'null' ? relationShape(rel, location).decode(value, state, location) : getNodeValue(value);
        }
        return model.fromRecord(record);
      },
    };
    this.types.set(nativeType, shape);
    this.ksmlTypes.add(ksmlType);
    return shape;
  }

  private identityNames(metadata: WireEntityMetadata): Map<string, string> {
    const names = new Map<string, string>();
    for (const key of ['id', 'version']) {
      const field = metadata.fields[key];
      if (!field) fail('REFERENCE_CONFIGURATION', '');
      for (const name of [key, field.wireName, ...field.aliases]) names.set(name, key);
    }
    return names;
  }
}
