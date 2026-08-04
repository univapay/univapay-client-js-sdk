/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Response Phone Number schema. */
export interface TokenResponsePhoneNumber {
  /** Returned as an integer in the response. */
  countryCode?: number;
  /** Local phone number. */
  localNumber?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponsePhoneNumberSchema: Schema<TokenResponsePhoneNumber> = typedExpandoObject(
  {
    countryCode: ['country_code', optional(number())],
    localNumber: ['local_number', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
