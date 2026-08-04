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

/** Monetary amount object serialized by backend config models. */
export interface MerchantWebhookMoneyAmount {
  /** Amount in minor currency units. */
  amount?: number;
  /** ISO 4217 currency code. */
  currency?: string;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookMoneyAmountSchema: Schema<MerchantWebhookMoneyAmount> = typedExpandoObject(
  {
    amount: ['amount', optional(number())],
    currency: ['currency', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
