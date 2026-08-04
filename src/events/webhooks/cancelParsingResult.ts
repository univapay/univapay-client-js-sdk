/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { CancelWebhookCallback } from '../../models/cancelWebhookCallback';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { CancelEventParsingResult } from './cancelEventParsingResult';

/**
 * Union type representing all possible cases, handled by Cancel handler.
 */
export type CancelParsingResult = CancelEventParsingResult | UnknownEvent;

export namespace CancelParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: CancelParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to CancelFinished type case.
   *
   * Fired when a cancellation request reaches a terminal status (`successful`, `failed`, `error`). The
   * `data` field contains the full Cancel object.
   */
  export function isCancelFinishedEvent(
    result: CancelParsingResult
  ): result is CancelWebhookCallback {
    return CancelEventParsingResult.isCancelWebhookCallback(result);
  }
}
