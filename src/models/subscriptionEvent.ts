/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionEvent
 */
export enum SubscriptionEvent {
  SubscriptionCreated = 'subscription_created',
  SubscriptionPayment = 'subscription_payment',
  SubscriptionCompleted = 'subscription_completed',
  SubscriptionFailure = 'subscription_failure',
  SubscriptionCanceled = 'subscription_canceled',
  SubscriptionSuspended = 'subscription_suspended',
}

/**
 * Schema for SubscriptionEvent
 */
export const subscriptionEventSchema: Schema<SubscriptionEvent> = stringEnum(
  SubscriptionEvent
);
