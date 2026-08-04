/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  SubscriptionTerminateWithStatus,
  subscriptionTerminateWithStatusSchema,
} from './subscriptionTerminateWithStatus.js';

/** Next scheduled payment details for a subscription. */
export interface SubscriptionNextPayment {
  /** Unique identifier. */
  id?: string;
  /** Scheduled due date. */
  dueDate?: string;
  /** IANA timezone identifier. */
  zoneId?: string;
  /** Amount in the smallest currency unit. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Amount formatted for display. */
  amountFormatted?: number;
  /** Whether the payment has been paid. */
  isPaid?: boolean;
  /** Whether this is the final payment in the schedule. */
  isLastPayment?: boolean;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  /** Scheduled retry date. */
  retryDate?: string | null;
  /** Schedule a status transition on a payment's due date. Set to `suspended` or `canceled` to schedule termination. Send `null` to cancel a previously scheduled transition. */
  terminateWithStatus?: SubscriptionTerminateWithStatus | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionNextPaymentSchema: Schema<SubscriptionNextPayment> = typedExpandoObject(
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
    retryDate: ['retry_date', optional(nullable(string()))],
    terminateWithStatus: [
      'terminate_with_status',
      optional(nullable(subscriptionTerminateWithStatusSchema)),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
