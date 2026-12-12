import type {UserContext} from './context';

/** A codec may preserve additional verified identity properties on this object. */
export interface ObjectReferenceIdentity {
  readonly id: bigint;
  readonly version: bigint;
}

export interface ObjectReferenceCodec {
  protect(context: UserContext, objectType: string, identity: ObjectReferenceIdentity): string;
  restore(context: UserContext, token: string, expectedObjectType: string): ObjectReferenceIdentity;
}

export type ObjectReferenceErrorCode =
  | 'REFERENCE_CONFIGURATION' | 'REFERENCE_UNAVAILABLE' | 'REFERENCE_PROTECT_FAILED'
  | 'REFERENCE_INVALID' | 'REFERENCE_RESTORE_FAILED' | 'REFERENCE_REQUIRED'
  | 'REFERENCE_RAW_IDENTITY' | 'REFERENCE_DUPLICATE_MEMBER' | 'REFERENCE_FIELD_COLLISION'
  | 'REFERENCE_INPUT_MODE';

/** Errors crossing the reference boundary never include a token, key or identity. */
export class ObjectReferenceError extends Error {
  constructor(readonly code: ObjectReferenceErrorCode, readonly instancePath = '') {
    super(instancePath ? code + ' at ' + instancePath : code);
    this.name = 'ObjectReferenceError';
  }
}
