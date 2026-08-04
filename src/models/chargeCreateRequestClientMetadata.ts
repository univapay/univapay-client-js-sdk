/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Charge Create Request Client Metadata schema. */
export interface ChargeCreateRequestClientMetadata {
  /** Consumer's IPv4 address. */
  ipAddress?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCreateRequestClientMetadataSchema: Schema<ChargeCreateRequestClientMetadata> = typedExpandoObject(
  { ipAddress: ['ip_address', optional(string())] },
  'additionalProperties',
  optional(unknown())
);
