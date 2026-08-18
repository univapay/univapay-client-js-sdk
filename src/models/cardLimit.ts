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

/** Per-card spending limit enforced on card payments, evaluated over a rolling duration. */
export interface CardLimit {
  /** Maximum amount a single card may charge within `duration`. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Limit amount formatted for display. */
  amountFormatted?: number;
  /** ISO-8601 period over which the limit is evaluated (e.g. P1M). */
  duration?: string;
  additionalProperties?: Record<string, unknown>;
}

export const cardLimitSchema: Schema<CardLimit> = typedExpandoObject(
  {
    amount: ['amount', optional(number())],
    currency: ['currency', optional(string())],
    amountFormatted: ['amount_formatted', optional(number())],
    duration: ['duration', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
