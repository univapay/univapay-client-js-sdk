/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Response Card Data Cvv Authorize schema. */
export interface TokenResponseCardDataCvvAuthorize {
  /** Enabled value. */
  enabled?: boolean;
  /** Current status of the resource. */
  status?: string | null;
  /** Charge identifier. */
  chargeId?: string | null;
  /** Credentials identifier. */
  credentialsId?: string | null;
  /** ISO-4217 currency code. */
  currency?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseCardDataCvvAuthorizeSchema: Schema<TokenResponseCardDataCvvAuthorize> = typedExpandoObject(
  {
    enabled: ['enabled', optional(boolean())],
    status: ['status', optional(nullable(string()))],
    chargeId: ['charge_id', optional(nullable(string()))],
    credentialsId: ['credentials_id', optional(nullable(string()))],
    currency: ['currency', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
