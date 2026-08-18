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

/** Shipping address for a Paidy token. `zip` is required; the server additionally requires at least one of `line1`, `line2`, `city`, or `state` to be present (not enforceable at the schema level). */
export interface TokenCreatePaidyDataShippingAddress {
  /** Japanese postal code (e.g., '105-0011'). */
  zip: string;
  /** Primary street address line. */
  line1?: string;
  /** Secondary street address line. */
  line2?: string;
  /** City or locality. */
  city?: string;
  /** State or prefecture. */
  state?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreatePaidyDataShippingAddressSchema: Schema<TokenCreatePaidyDataShippingAddress> = typedExpandoObject(
  {
    zip: ['zip', string()],
    line1: ['line1', optional(string())],
    line2: ['line2', optional(string())],
    city: ['city', optional(string())],
    state: ['state', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
