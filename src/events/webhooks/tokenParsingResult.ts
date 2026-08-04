/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { TokenWebhookEvent } from '../../models/tokenWebhookEvent';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { TokenEventParsingResult } from './tokenEventParsingResult';

/**
 * Union type representing all possible cases, handled by Token handler.
 */
export type TokenParsingResult = TokenEventParsingResult | UnknownEvent;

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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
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
    return TokenEventParsingResult.isTokenWebhookEvent(result);
  }
}
