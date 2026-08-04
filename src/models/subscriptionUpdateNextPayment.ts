/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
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

/** Fields that can be updated on the next scheduled payment. */
export interface SubscriptionUpdateNextPayment {
  /** Next payment date (YYYY-MM-DD).  Note: Only available for merchants permitted to edit next payment dates. */
  dueDate?: string;
  /** Next payment amount. Not available for limited-cycle subscriptions.  Only available for permitted merchants.  This does not change subsequent cycle amounts. */
  amount?: number;
  /** Schedule a status transition on a payment's due date. Set to `suspended` or `canceled` to schedule termination. Send `null` to cancel a previously scheduled transition. */
  terminateWithStatus?: SubscriptionTerminateWithStatus | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionUpdateNextPaymentSchema: Schema<SubscriptionUpdateNextPayment> = typedExpandoObject(
  {
    dueDate: ['due_date', optional(string())],
    amount: ['amount', optional(number())],
    terminateWithStatus: [
      'terminate_with_status',
      optional(nullable(subscriptionTerminateWithStatusSchema)),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
