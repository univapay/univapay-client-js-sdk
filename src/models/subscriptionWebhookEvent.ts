/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { Subscription, subscriptionSchema } from './subscription.js';
import {
  SubscriptionEvent,
  subscriptionEventSchema,
} from './subscriptionEvent.js';

/** Webhook envelope for subscription lifecycle events. Fired as `subscription_created` when a subscription is created and its first payment initiated, `subscription_payment` when a scheduled payment processes successfully, `subscription_completed` when all scheduled payments complete, `subscription_failure` when a scheduled payment fails, `subscription_canceled` when a subscription is cancelled before all payments complete, and `subscription_suspended` when a subscription is paused. The `data` field contains the full Subscription object at the time of the event. */
export interface SubscriptionWebhookEvent {
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Event type discriminator — `subscription_created`, `subscription_payment`, `subscription_completed`, `subscription_failure`, `subscription_canceled`, or `subscription_suspended`. */
  event: SubscriptionEvent;
  /** The Subscription object represents a recurring payment schedule. */
  data?: Subscription;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionWebhookEventSchema: Schema<SubscriptionWebhookEvent> = lazy(
  () =>
    typedExpandoObject(
      {
        id: ['id', optional(string())],
        event: ['event', subscriptionEventSchema],
        data: ['data', optional(subscriptionSchema)],
        createdOn: ['created_on', optional(string())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
