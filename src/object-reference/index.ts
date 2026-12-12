import {createCipheriv, createDecipheriv, randomBytes} from 'node:crypto';
import {UserContext} from '../core/context';
import type {RuntimeLogger} from '../core/runtime-logging';
import {ObjectReferenceCodec, ObjectReferenceError, ObjectReferenceIdentity} from '../core/object-reference';
export * from './protected-json';

function aad(type: string): Buffer {
  if (typeof type !== 'string' || !type.length || /[\uD800-\uDFFF]/u.test(type)) throw new TypeError();
  return Buffer.from('teaql.secure-doc-ref.tsr1\0' + type, 'utf8');
}

export class EnvironmentAesGcmObjectReferenceCodec implements ObjectReferenceCodec {
  readonly #key: Buffer;

  constructor(environment: Readonly<Record<string, string | undefined>> = process.env) {
    const raw = environment.TEAQL_SECURE_DOC_REF_KEY;
    if (typeof raw !== 'string' || raw.length !== 44) throw new ObjectReferenceError('REFERENCE_CONFIGURATION');
    this.#key = Buffer.from(raw, 'base64');
    if (this.#key.length !== 32 || this.#key.toString('base64') !== raw) {
      throw new ObjectReferenceError('REFERENCE_CONFIGURATION');
    }
  }

  protect(_context: UserContext, type: string, identity: ObjectReferenceIdentity): string {
    try {
      const nonce = randomBytes(12);
      const cipher = createCipheriv('aes-256-gcm', this.#key, nonce);
      cipher.setAAD(aad(type));
      const plain = Buffer.alloc(16);
      plain.writeBigInt64BE(identity.id);
      plain.writeBigInt64BE(identity.version, 8);
      const payload = Buffer.concat([nonce, cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
      return 'tsr1.' + payload.toString('base64url');
    } catch {
      throw new ObjectReferenceError('REFERENCE_PROTECT_FAILED');
    }
  }

  restore(_context: UserContext, token: string, type: string): ObjectReferenceIdentity {
    try {
      if (typeof token !== 'string' || token.length !== 64 || !token.startsWith('tsr1.')) throw new TypeError();
      const bytes = Buffer.from(token.slice(5), 'base64url');
      if (bytes.length !== 44 || bytes.toString('base64url') !== token.slice(5)) throw new TypeError();
      const cipher = createDecipheriv('aes-256-gcm', this.#key, bytes.subarray(0, 12));
      cipher.setAAD(aad(type));
      cipher.setAuthTag(bytes.subarray(28));
      const plain = Buffer.concat([cipher.update(bytes.subarray(12, 28)), cipher.final()]);
      return {id: plain.readBigInt64BE(), version: plain.readBigInt64BE(8)};
    } catch {
      throw new ObjectReferenceError('REFERENCE_INVALID');
    }
  }
}


/** Build once at application startup. Every Context receives the selected instance. */
export class ObjectReferenceRuntimeBuilder {
  private enabled = false;
  private custom?: ObjectReferenceCodec;

  enableObjectReferences(): this { this.enabled = true; return this; }
  objectReferenceCodec(codec: ObjectReferenceCodec): this {
    if (!codec || typeof codec.protect !== 'function' || typeof codec.restore !== 'function') {
      throw new ObjectReferenceError('REFERENCE_CONFIGURATION');
    }
    this.custom = codec;
    return this;
  }

  build(environment?: Readonly<Record<string, string | undefined>>): ObjectReferenceRuntime {
    return new ObjectReferenceRuntime(this.custom ?? (this.enabled ? new EnvironmentAesGcmObjectReferenceCodec(environment) : undefined));
  }
}

export class ObjectReferenceRuntime {
  constructor(private readonly codec?: ObjectReferenceCodec) {}
  newContext(logger?: RuntimeLogger): UserContext { return new UserContext(logger, this.codec); }
}
