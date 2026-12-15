export type EntityId = string | number | bigint;
import {EntityVersion, EntityVersionInput, entityVersion} from './mutation-version';
import {snapshotQuery} from './query-snapshot';
import {fenceTransactionEntity, requireKnownTransactionOutcome} from './context-transaction';

export type EntityKey = Readonly<{ entity: string; id: EntityId }>;
export type EntityChange = Readonly<{ key: EntityKey; values: Readonly<Record<string, unknown>> }>;

const identity = (key: EntityKey): string => `${key.entity}\u0000${typeof key.id}:${String(key.id)}`;

/** Pending mutation ledger shared by one generated object graph. */
export class EntityRoot {
  private readonly changes = new Map<string, { key: EntityKey; values: Record<string, unknown> }>();
  private readonly originalVersions = new Map<string, { key: EntityKey; version: EntityVersion }>();
  private readonly newKeys = new Map<string, EntityKey>();
  private readonly deletedKeys = new Map<string, EntityKey>();
  private readonly traces = new Map<string, { key: EntityKey; nodes: readonly TraceNode[] }>();

  /** @internal An unconfirmed transaction cannot be replayed from this ledger. */
  fenceTransactionOutcome(): void { fenceTransactionEntity(this); }
  requireKnownTransactionOutcome(entity?: object): void {
    requireKnownTransactionOutcome(this);
    if (entity) requireKnownTransactionOutcome(entity);
  }

  /** A complete per-entity lineage replaces, rather than extends, graph fallback. */
  setTraceChain(key: EntityKey, nodes: readonly TraceNode[]): void {
    this.traces.set(identity(key), { key: Object.freeze({ ...key }), nodes: cloneTraceNodes(nodes) });
  }
  traceChain(key: EntityKey): readonly TraceNode[] | undefined { return this.traces.get(identity(key))?.nodes; }

  set(key: EntityKey, field: string, value: unknown): void {
    if (!field.trim()) throw new TypeError('field is required');
    const id = identity(key);
    const entry = this.changes.get(id) ?? { key: Object.freeze({ ...key }), values: Object.create(null) };
    entry.values[field] = value;
    this.changes.set(id, entry);
  }

  snapshot(): EntityChange[] {
    return [...this.changes.values()].map(entry => ({
      key: Object.freeze({ ...entry.key }),
      values: Object.freeze({ ...entry.values }),
    }));
  }

  change(key: EntityKey): Readonly<Record<string, unknown>> {
    return Object.freeze({ ...(this.changes.get(identity(key))?.values ?? {}) });
  }

  /** @internal A save-attempt undo of selected fields on one typed identity.
   * No lifecycle/version/trace changes or unrelated caller edits are reverted. */
  captureFields(key: EntityKey, fields: readonly string[]): () => void {
    const id = identity(key), before = this.changes.get(id)?.values ?? {};
    const captured = new Map(fields.map(field => [field, {
      present: Object.prototype.hasOwnProperty.call(before, field), value: snapshotQuery(before[field]),
    }]));
    return () => {
      const entry = this.changes.get(id) ?? {key: Object.freeze({...key}), values: Object.create(null)};
      for (const [field, value] of captured) {
        if (value.present) {
          entry.values[field] = snapshotQuery(value.value);
          continue;
        }
        delete entry.values[field];
      }
      if (Object.keys(entry.values).length) {
        this.changes.set(id,entry);
        return;
      }
      this.changes.delete(id);
    };
  }

  /** @internal Remove only the exact intents observed during baseline comparison. */
  discardFields(key: EntityKey, observed: Readonly<Record<string, unknown>>): void {
    const id = identity(key), entry = this.changes.get(id);
    if (!entry) return;
    for (const [field, value] of Object.entries(observed)) {
      if (Object.prototype.hasOwnProperty.call(entry.values, field) && Object.is(entry.values[field], value)) delete entry.values[field];
    }
    if (!Object.keys(entry.values).length) this.changes.delete(id);
  }

  mergeFrom(other: EntityRoot): void {
    this.requireKnownTransactionOutcome();
    other.requireKnownTransactionOutcome();
    if (other === this) return;
    // Validate the whole explicit merge before copying any pending state.
    for (const entry of other.snapshotVersions()) this.requireMatchingVersion(entry.key, entry.version);
    for (const entry of other.snapshot()) for (const [field, value] of Object.entries(entry.values)) this.set(entry.key, field, value);
    for (const key of other.newKeys.values()) this.markAsNew(key);
    for (const key of other.deletedKeys.values()) this.markAsDeleted(key);
    for (const entry of other.snapshotVersions()) this.setOriginalVersion(entry.key, entry.version);
    for (const entry of other.traces.values()) this.setTraceChain(entry.key, entry.nodes);
  }

  /** Import one explicitly reached entity, never its foreign graph or ownership. */
  mergeEntityFrom(other: EntityRoot, key: EntityKey): void {
    this.requireKnownTransactionOutcome();
    other.requireKnownTransactionOutcome();
    if (other === this) return;
    const version = other.originalVersion(key);
    if (version !== undefined) this.requireMatchingVersion(key, version);
    for (const [field, value] of Object.entries(other.change(key))) this.set(key, field, value);
    if (other.isNew(key)) this.markAsNew(key);
    if (other.isDeleted(key)) this.markAsDeleted(key);
    if (version !== undefined) this.setOriginalVersion(key, version);
    const trace = other.traceChain(key);
    if (trace) this.setTraceChain(key, trace);
  }

  hasPending(key: EntityKey): boolean {
    const id = identity(key);
    return this.newKeys.has(id) || this.deletedKeys.has(id)
      || Object.keys(this.changes.get(id)?.values ?? {}).length > 0;
  }

  private snapshotVersions(): Array<{ key: EntityKey; version: EntityVersion }> { return [...this.originalVersions.values()]; }

  rekey(oldKey: EntityKey, newKey: EntityKey): void {
    const oldId = identity(oldKey); const newId = identity(newKey); if (oldId === newId) return;
    const loadedVersion = this.originalVersion(oldKey);
    if (loadedVersion !== undefined) this.requireMatchingVersion(newKey, loadedVersion);
    const entry = this.changes.get(oldId); if (entry) { this.changes.delete(oldId); for (const [field, value] of Object.entries(entry.values)) this.set(newKey, field, value); }
    const version = this.originalVersions.get(oldId); if (version !== undefined) { this.originalVersions.delete(oldId); this.originalVersions.set(newId, { key: Object.freeze({ ...newKey }), version: version.version }); }
    if (this.newKeys.delete(oldId)) this.newKeys.set(newId, Object.freeze({ ...newKey }));
    if (this.deletedKeys.delete(oldId)) this.deletedKeys.set(newId, Object.freeze({ ...newKey }));
    const trace = this.traces.get(oldId);
    if (trace) { this.traces.delete(oldId); this.setTraceChain(newKey, trace.nodes); }
  }

  clearEntity(key: EntityKey): void {
    const id = identity(key); this.changes.delete(id); this.newKeys.delete(id); this.deletedKeys.delete(id); this.traces.delete(id);
  }

  private requireMatchingVersion(key: EntityKey, version: EntityVersion): void {
    const original = this.originalVersion(key);
    if (original !== undefined && original !== version) {
      throw new Error('ENTITY_VERSION_CONFLICT: one graph cannot contain different loaded versions of the same typed entity');
    }
  }
  setOriginalVersion(key: EntityKey, input: EntityVersionInput): void {
    const version = entityVersion(input);
    this.requireMatchingVersion(key, version);
    this.originalVersions.set(identity(key), { key: Object.freeze({ ...key }), version });
  }
  /** @internal Accept only the authoritative result after this key committed. */
  acceptCommittedVersion(key: EntityKey, input: EntityVersionInput): void {
    const version = entityVersion(input);
    if (this.hasPending(key)) throw new Error('ENTITY_COMMIT_PENDING: clear committed changes before accepting the persisted version');
    this.originalVersions.set(identity(key), { key: Object.freeze({ ...key }), version });
  }

  /** @internal Accept a transaction-local baseline and undo it on rollback. */
  stagePersistedVersion(key: EntityKey, input: EntityVersionInput): () => void {
    const id = identity(key);
    const version = entityVersion(input);
    const before = this.originalVersions.get(id);
    const changes = this.change(key);
    const fresh = this.isNew(key);
    const deleted = this.isDeleted(key);
    const trace = this.traces.get(id);
    this.clearEntity(key);
    this.acceptCommittedVersion(key, version);
    return () => {
      const later = this.change(key);
      const laterTrace = this.traces.get(id);
      const deletedLater = this.isDeleted(key);
      this.clearEntity(key);
      const restoreVersion = () => {
        if (before) {
          this.originalVersions.set(id, before);
          return;
        }
        this.originalVersions.delete(id);
      };
      restoreVersion();
      if (fresh) this.markAsNew(key);
      const replayChanges = () => {
        if (deleted || deletedLater) {
          this.markAsDeleted(key);
          return;
        }
        for (const [field, value] of Object.entries({ ...changes, ...later })) this.set(key, field, value);
      };
      replayChanges();
      const pendingTrace = laterTrace ?? trace;
      if (pendingTrace) this.traces.set(id, pendingTrace);
    };
  }
  originalVersion(key: EntityKey): EntityVersion | undefined { return this.originalVersions.get(identity(key))?.version; }
  markAsNew(key: EntityKey): void { this.newKeys.set(identity(key), Object.freeze({ ...key })); }
  isNew(key: EntityKey): boolean { return this.newKeys.has(identity(key)); }
  markAsDeleted(key: EntityKey): void { const id = identity(key); this.changes.delete(id); this.deletedKeys.set(id, Object.freeze({ ...key })); }
  isDeleted(key: EntityKey): boolean { return this.deletedKeys.has(identity(key)); }

  clearCommitted(): void {
    this.changes.clear();
    this.newKeys.clear();
    this.deletedKeys.clear();
    this.traces.clear();
  }
}
import { cloneTraceNodes, TraceNode } from './trace-chain';
