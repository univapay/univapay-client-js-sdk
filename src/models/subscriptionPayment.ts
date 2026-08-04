/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Represents a single scheduled or historical payment for a subscription. */
export interface SubscriptionPayment {
  /** Unique identifier. */
  id?: string;
  /** Scheduled due date. */
  dueDate?: string;
  /** IANA Timezone ID. */
  zoneId?: string;
  /** Amount in the smallest currency unit. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Amount formatted for display. */
  amountFormatted?: number;
  /** Indicates whether this specific payment cycle has been successfully charged. */
  isPaid?: boolean;
  /** Indicates if this is the final payment in a limited-cycle subscription. */
  isLastPayment?: boolean;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionPaymentSchema: Schema<SubscriptionPayment> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    dueDate: ['due_date', optional(string())],
    zoneId: ['zone_id', optional(string())],
    amount: ['amount', optional(number())],
    currency: ['currency', optional(string())],
    amountFormatted: ['amount_formatted', optional(number())],
    isPaid: ['is_paid', optional(boolean())],
    isLastPayment: ['is_last_payment', optional(boolean())],
    createdOn: ['created_on', optional(string())],
    updatedOn: ['updated_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
