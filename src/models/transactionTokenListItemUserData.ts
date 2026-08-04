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

/** Transaction Token List Item User Data schema. */
export interface TransactionTokenListItemUserData {
  /** Cardholder name value. */
  cardholderName?: string;
  /** Customer email address. */
  email?: string;
  /** Brand or network name. */
  brand?: string;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenListItemUserDataSchema: Schema<TransactionTokenListItemUserData> = typedExpandoObject(
  {
    cardholderName: ['cardholder_name', optional(string())],
    email: ['email', optional(string())],
    brand: ['brand', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
