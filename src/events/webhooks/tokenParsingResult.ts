/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { TokenEvent } from '../../models/tokenEvent';
import { TokenWebhookEvent } from '../../models/tokenWebhookEvent';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { TokenEventParsingResult } from './tokenEventParsingResult';

/**
 * Union type representing all possible cases, handled by Token handler.
 */
export type TokenParsingResult = TokenEventParsingResult | UnknownEvent;

// CUSTOMIZATION (S6, documented library limitation): every `token_*` webhook shares
// one wire shape (TokenWebhookEvent) discriminated only by the `event` field, so the
// spec's oneOf maps all seven `event` values to the *same* schema reference. The
// generated per-event guards below used to all delegate to
// `TokenEventParsingResult.isTokenWebhookEvent(result)`, i.e. "is this shape valid at
// all" — never checking which event it actually was. Worse, @apimatic/schema's oneOf
// resolver appears to memoize type identity per schema object the first time it
// validates a discriminator value against a shared schema reference, so re-validating
// the *same* schema under a *different* discriminator key intermittently returns
// false (only the first-seen keys, 'token_created'/'token_updated', kept passing).
// Fixed here by checking the mapped `event` discriminator directly instead of
// re-running the shared-schema validity check — simpler and actually correct.
export namespace TokenParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: TokenParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to TokenCreated type case.
   *
   * Fired when a new transaction token is created. The `data` field contains the full TransactionToken
   * object.
   */
  export function isTokenCreatedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return !isUnknownEvent(result) && result.event === TokenEvent.TokenCreated;
  }

  /**
   * Validation method to narrow down union type to TokenUpdated type case.
   *
   * Fired when a transaction token is updated (e.g., metadata change). The `data` field contains the
   * full TransactionToken object.
   */
  export function isTokenUpdatedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return !isUnknownEvent(result) && result.event === TokenEvent.TokenUpdated;
  }

  /**
   * Validation method to narrow down union type to TokenThreeDsUpdated type case.
   *
   * Fired when the 3-D Secure data associated with a token is updated. The `data` field contains the
   * full TransactionToken object.
   */
  export function isTokenThreeDsUpdatedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return (
      !isUnknownEvent(result) &&
      result.event === TokenEvent.TokenThreeDSUpdated
    );
  }

  /**
   * Validation method to narrow down union type to TokenCvvAuthUpdated type case.
   *
   * Fired when the CVV authorization result for a token is updated. The `data` field contains the full
   * TransactionToken object.
   */
  export function isTokenCvvAuthUpdatedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return (
      !isUnknownEvent(result) &&
      result.event === TokenEvent.TokenCvvAuthUpdated
    );
  }

  /**
   * Validation method to narrow down union type to TokenCvvAuthCheckUpdated type case.
   *
   * Fired when the CVV auth check status for a token changes. The `data` field contains the full
   * TransactionToken object.
   */
  export function isTokenCvvAuthCheckUpdatedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return (
      !isUnknownEvent(result) &&
      result.event === TokenEvent.TokenCvvAuthCheckUpdated
    );
  }

  /**
   * Validation method to narrow down union type to TokenReplaced type case.
   *
   * Fired when a transaction token is replaced by a new token (e.g., after card update). The `data`
   * field contains the replacement TransactionToken object.
   */
  export function isTokenReplacedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return !isUnknownEvent(result) && result.event === TokenEvent.TokenReplaced;
  }

  /**
   * Validation method to narrow down union type to RecurringTokenDeleted type case.
   *
   * Fired when a recurring transaction token is deleted. The `data` field contains the deleted
   * TransactionToken object.
   */
  export function isRecurringTokenDeletedEvent(
    result: TokenParsingResult
  ): result is TokenWebhookEvent {
    return (
      !isUnknownEvent(result) &&
      result.event === TokenEvent.RecurringTokenDeleted
    );
  }
}
