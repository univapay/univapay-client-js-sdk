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

/** Transaction Token Update Request Data Phone Number schema. */
export interface TransactionTokenUpdateRequestDataPhoneNumber {
  /** Telephone country code. */
  countryCode?: string;
  /** Local phone number. */
  localNumber?: string;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenUpdateRequestDataPhoneNumberSchema: Schema<TransactionTokenUpdateRequestDataPhoneNumber> = typedExpandoObject(
  {
    countryCode: ['country_code', optional(string())],
    localNumber: ['local_number', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
