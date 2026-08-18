/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Time-of-day override applied when calculating expirations, shared by convenience-store and bank-transfer configuration. */
export interface ExpirationTimeShift {
  /** ISO-8601 offset time (HH:mm:ssXXX) that overrides the expiration cutoff. Omitted entirely when no override is configured. */
  value?: string;
  /** Whether the time-of-day override is applied. */
  enabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const expirationTimeShiftSchema: Schema<ExpirationTimeShift> = typedExpandoObject(
  {
    value: ['value', optional(string())],
    enabled: ['enabled', optional(boolean())],
  },
  'additionalProperties',
  optional(unknown())
);
