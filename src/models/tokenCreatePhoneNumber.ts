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

/** Token Create Phone Number schema. */
export interface TokenCreatePhoneNumber {
  /** Country code as string (e.g., '1' or '81'). */
  countryCode: string;
  /** Local phone number. */
  localNumber: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreatePhoneNumberSchema: Schema<TokenCreatePhoneNumber> = typedExpandoObject(
  {
    countryCode: ['country_code', string()],
    localNumber: ['local_number', string()],
  },
  'additionalProperties',
  optional(unknown())
);
