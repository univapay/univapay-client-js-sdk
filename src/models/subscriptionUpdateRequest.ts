/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import {
  SubscriptionInstallmentPlan,
  subscriptionInstallmentPlanSchema,
} from './subscriptionInstallmentPlan.js';
import {
  SubscriptionPeriod,
  subscriptionPeriodSchema,
} from './subscriptionPeriod.js';
import {
  SubscriptionPlanSettings,
  subscriptionPlanSettingsSchema,
} from './subscriptionPlanSettings.js';
import {
  SubscriptionUpdateNextPayment,
  subscriptionUpdateNextPaymentSchema,
} from './subscriptionUpdateNextPayment.js';
import {
  SubscriptionUpdateScheduleSettings,
  subscriptionUpdateScheduleSettingsSchema,
} from './subscriptionUpdateScheduleSettings.js';
import {
  SubscriptionUpdateStatus,
  subscriptionUpdateStatusSchema,
} from './subscriptionUpdateStatus.js';

/** Request payload for updating a subscription. */
export interface SubscriptionUpdateRequest {
  /** Transaction token ID used for the subscription.  Can be changed to update the payment method (e.g., when a card expires).  Allowed only when the status is `unconfirmed`, `unpaid`, `current`, or `suspended`. */
  transactionTokenId?: string;
  /** The recurring charge amount (applied to the cycle after the next one).  Not available for limited-cycle subscriptions.  To change the immediate next payment amount, update `next_payment.amount` instead. */
  amount?: number;
  /** Subscription Period schema. */
  period?: SubscriptionPeriod;
  /** ISO-8601 Duration for custom frequency (e.g., P3D, P2M). Cannot be used together with `period`. Only allowed before the subscription's first payment has been paid. */
  cyclicalPeriod?: string;
  /** Different amount for the first charge. Only allowed while the subscription status is still editable (before it has started) and requires the App Token Secret. */
  initialAmount?: number;
  /** Configuration for limited-cycle subscriptions (Univapay side). */
  subscriptionPlan?: SubscriptionPlanSettings;
  /** Configuration for credit card company side installments. */
  installmentPlan?: SubscriptionInstallmentPlan;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Update the subscription status.  `suspended`: Pause the subscription.  `unpaid`: Resume a suspended subscription. */
  status?: SubscriptionUpdateStatus;
  /** Schedule settings that can be updated on a subscription. */
  scheduleSettings?: SubscriptionUpdateScheduleSettings;
  /** Fields that can be updated on the next scheduled payment. */
  nextPayment?: SubscriptionUpdateNextPayment;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionUpdateRequestSchema: Schema<SubscriptionUpdateRequest> = lazy(
  () =>
    typedExpandoObject(
      {
        transactionTokenId: ['transaction_token_id', optional(string())],
        amount: ['amount', optional(number())],
        period: ['period', optional(subscriptionPeriodSchema)],
        cyclicalPeriod: ['cyclical_period', optional(string())],
        initialAmount: ['initial_amount', optional(number())],
        subscriptionPlan: [
          'subscription_plan',
          optional(subscriptionPlanSettingsSchema),
        ],
        installmentPlan: [
          'installment_plan',
          optional(subscriptionInstallmentPlanSchema),
        ],
        metadata: ['metadata', optional(genericMetadataSchema)],
        status: ['status', optional(subscriptionUpdateStatusSchema)],
        scheduleSettings: [
          'schedule_settings',
          optional(subscriptionUpdateScheduleSettingsSchema),
        ],
        nextPayment: [
          'next_payment',
          optional(subscriptionUpdateNextPaymentSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
