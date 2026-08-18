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
  TerminateWithStatus,
  terminateWithStatusSchema,
} from './terminateWithStatus.js';

/** A single scheduled payment produced by the subscription plan simulation. */
export interface SubscriptionSimulationPayment {
  /** Scheduled due date for this simulated payment (YYYY-MM-DD). */
  dueDate?: string;
  /** IANA timezone identifier used to resolve the due date. */
  zoneId?: string;
  /** Amount to be charged on this cycle, in the smallest currency unit. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Always `false` for simulated payments — no real payment has been made. */
  isPaid?: boolean;
  /** Whether this is the final payment in the simulated schedule. */
  isLastPayment?: boolean;
  /** Always `null` for simulated payments — populated only once a real payment settles. */
  successfulPaymentDate?: string | null;
  /** The status the subscription would transition to on this payment's due date, if a termination is scheduled. `null` when no termination applies. */
  terminateWithStatus?: TerminateWithStatus | null;
  /** ISO-8601 Duration for the retry interval applied if this payment fails (e.g., P5D). `null` if no retry interval is configured. */
  retryInterval?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionSimulationPaymentSchema: Schema<SubscriptionSimulationPayment> = typedExpandoObject(
  {
    dueDate: ['due_date', optional(string())],
    zoneId: ['zone_id', optional(string())],
    amount: ['amount', optional(number())],
    currency: ['currency', optional(string())],
    isPaid: ['is_paid', optional(boolean())],
    isLastPayment: ['is_last_payment', optional(boolean())],
    successfulPaymentDate: [
      'successful_payment_date',
      optional(nullable(string())),
    ],
    terminateWithStatus: [
      'terminate_with_status',
      optional(nullable(terminateWithStatusSchema)),
    ],
    retryInterval: ['retry_interval', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
