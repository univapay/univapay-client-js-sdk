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

/** Monetary amount used by checkout configuration limits and thresholds. */
export interface CheckoutMoneyAmount {
  /** Amount in the smallest unit of the currency. */
  amount?: number;
  /** Amount formatted for display. */
  amountFormatted?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutMoneyAmountSchema: Schema<CheckoutMoneyAmount> = typedExpandoObject(
  {
    amount: ['amount', optional(number())],
    amountFormatted: ['amount_formatted', optional(number())],
    currency: ['currency', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
