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

/** Shipping address returned for a Paidy token. */
export interface TokenResponsePaidyDataShippingAddress {
  /** Japanese postal code. */
  zip?: string | null;
  /** Primary street address line. */
  line1?: string | null;
  /** Secondary street address line. */
  line2?: string | null;
  /** City or locality. */
  city?: string | null;
  /** State or prefecture. */
  state?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponsePaidyDataShippingAddressSchema: Schema<TokenResponsePaidyDataShippingAddress> = typedExpandoObject(
  {
    zip: ['zip', optional(nullable(string()))],
    line1: ['line1', optional(nullable(string()))],
    line2: ['line2', optional(nullable(string()))],
    city: ['city', optional(nullable(string()))],
    state: ['state', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
