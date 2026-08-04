/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TokenResponsePhoneNumber,
  tokenResponsePhoneNumberSchema,
} from './tokenResponsePhoneNumber.js';

/** Token Response Card Data Billing schema. */
export interface TokenResponseCardDataBilling {
  /** Primary street address line. */
  line1?: string | null;
  /** Secondary street address line. */
  line2?: string | null;
  /** State or prefecture. */
  state?: string | null;
  /** City or locality. */
  city?: string | null;
  /** Country code. */
  country?: string | null;
  /** Postal code. */
  zip?: string | null;
  /** Token Response Phone Number schema. */
  phoneNumber?: TokenResponsePhoneNumber;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseCardDataBillingSchema: Schema<TokenResponseCardDataBilling> = lazy(
  () =>
    typedExpandoObject(
      {
        line1: ['line1', optional(nullable(string()))],
        line2: ['line2', optional(nullable(string()))],
        state: ['state', optional(nullable(string()))],
        city: ['city', optional(nullable(string()))],
        country: ['country', optional(nullable(string()))],
        zip: ['zip', optional(nullable(string()))],
        phoneNumber: ['phone_number', optional(tokenResponsePhoneNumberSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
