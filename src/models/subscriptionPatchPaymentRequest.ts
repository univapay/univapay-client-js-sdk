/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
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

/** Request body for updating a scheduled payment. All fields are optional. Omitted fields are left unchanged. */
export interface SubscriptionPatchPaymentRequest {
  /** New due date for this payment (YYYY-MM-DD).  Only available to merchants with permission to edit payment dates. */
  dueDate?: string;
  /** Mark this payment as paid. Setting to `true` will trigger scheduling  of the next payment in the cycle. */
  isPaid?: boolean;
  /** Schedule a status transition on a payment's due date. Set to `suspended` or `canceled` to schedule termination. Send `null` to cancel a previously scheduled transition. */
  terminateWithStatus?: SubscriptionTerminateWithStatus | null;
  /** ISO-8601 Duration override for the retry interval on a scheduled payment (for example `P3D`). Send `null` to clear. */
  retryInterval?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionPatchPaymentRequestSchema: Schema<SubscriptionPatchPaymentRequest> = typedExpandoObject(
  {
    dueDate: ['due_date', optional(string())],
    isPaid: ['is_paid', optional(boolean())],
    terminateWithStatus: [
      'terminate_with_status',
      optional(nullable(subscriptionTerminateWithStatusSchema)),
    ],
    retryInterval: ['retry_interval', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
