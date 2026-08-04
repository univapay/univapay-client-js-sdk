/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  SubscriptionWebhookEvent,
  subscriptionWebhookEventSchema,
} from '../../models/subscriptionWebhookEvent.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type SubscriptionEventParsingResult = SubscriptionWebhookEvent;

const discriminatorMap = {
  'subscription_created': subscriptionWebhookEventSchema,
  'subscription_payment': subscriptionWebhookEventSchema,
  'subscription_completed': subscriptionWebhookEventSchema,
  'subscription_failure': subscriptionWebhookEventSchema,
  'subscription_canceled': subscriptionWebhookEventSchema,
  'subscription_suspended': subscriptionWebhookEventSchema,
};

export const subscriptionEventParsingResultSchema: Schema<SubscriptionEventParsingResult> = lazy(
  () => oneOf([subscriptionWebhookEventSchema], discriminatorMap, 'event')
);

export namespace SubscriptionEventParsingResult {
  /**
   * Validation method to narrow down union type to SubscriptionWebhookEvent type case.
   *
   * Fired when a new subscription is created and its first payment has been initiated. The `data` field
   * contains the full Subscription object.
   */
  export function isSubscriptionWebhookEvent(
    value: unknown
  ): value is SubscriptionWebhookEvent {
    return isMappedValueValidForSchema(value, subscriptionWebhookEventSchema);
  }
}
