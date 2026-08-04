/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { SubscriptionWebhookEvent } from '../../models/subscriptionWebhookEvent';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { SubscriptionEventParsingResult } from './subscriptionEventParsingResult';

/**
 * Union type representing all possible cases, handled by Subscription handler.
 */
export type SubscriptionParsingResult =
  | SubscriptionEventParsingResult
  | UnknownEvent;

export namespace SubscriptionParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: SubscriptionParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to SubscriptionCreated type case.
   *
   * Fired when a new subscription is created and its first payment has been initiated. The `data` field
   * contains the full Subscription object.
   */
  export function isSubscriptionCreatedEvent(
    result: SubscriptionParsingResult
  ): result is SubscriptionWebhookEvent {
    return SubscriptionEventParsingResult.isSubscriptionWebhookEvent(result);
  }

  /**
   * Validation method to narrow down union type to SubscriptionPayment type case.
   *
   * Fired when a scheduled subscription payment is successfully processed. The `data` field contains the
   * full Subscription object.
   */
  export function isSubscriptionPaymentEvent(
    result: SubscriptionParsingResult
  ): result is SubscriptionWebhookEvent {
    return SubscriptionEventParsingResult.isSubscriptionWebhookEvent(result);
  }

  /**
   * Validation method to narrow down union type to SubscriptionCompleted type case.
   *
   * Fired when a subscription completes all of its scheduled payments. The `data` field contains the
   * full Subscription object.
   */
  export function isSubscriptionCompletedEvent(
    result: SubscriptionParsingResult
  ): result is SubscriptionWebhookEvent {
    return SubscriptionEventParsingResult.isSubscriptionWebhookEvent(result);
  }

  /**
   * Validation method to narrow down union type to SubscriptionFailure type case.
   *
   * Fired when a scheduled subscription payment fails. The `data` field contains the full Subscription
   * object.
   */
  export function isSubscriptionFailureEvent(
    result: SubscriptionParsingResult
  ): result is SubscriptionWebhookEvent {
    return SubscriptionEventParsingResult.isSubscriptionWebhookEvent(result);
  }

  /**
   * Validation method to narrow down union type to SubscriptionCanceled type case.
   *
   * Fired when a subscription is cancelled before all payments complete. The `data` field contains the
   * full Subscription object.
   */
  export function isSubscriptionCanceledEvent(
    result: SubscriptionParsingResult
  ): result is SubscriptionWebhookEvent {
    return SubscriptionEventParsingResult.isSubscriptionWebhookEvent(result);
  }

  /**
   * Validation method to narrow down union type to SubscriptionSuspended type case.
   *
   * Fired when a subscription is suspended (paused). The `data` field contains the full Subscription
   * object.
   */
  export function isSubscriptionSuspendedEvent(
    result: SubscriptionParsingResult
  ): result is SubscriptionWebhookEvent {
    return SubscriptionEventParsingResult.isSubscriptionWebhookEvent(result);
  }
}
