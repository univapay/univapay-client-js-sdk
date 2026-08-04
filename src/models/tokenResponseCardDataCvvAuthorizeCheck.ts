/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Response Card Data Cvv Authorize Check schema. */
export interface TokenResponseCardDataCvvAuthorizeCheck {
  /** Current status of the resource. */
  status?: string | null;
  /** Charge identifier. */
  chargeId?: string | null;
  /** Date value. */
  date?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseCardDataCvvAuthorizeCheckSchema: Schema<TokenResponseCardDataCvvAuthorizeCheck> = typedExpandoObject(
  {
    status: ['status', optional(nullable(string()))],
    chargeId: ['charge_id', optional(nullable(string()))],
    date: ['date', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
