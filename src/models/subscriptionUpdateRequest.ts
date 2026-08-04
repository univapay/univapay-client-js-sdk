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
  /** A free-form dictionary for custom metadata. */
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
