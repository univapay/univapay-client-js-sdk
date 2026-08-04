/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { RefundWebhookCallback } from '../../models/refundWebhookCallback';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { RefundEventParsingResult } from './refundEventParsingResult';

/**
 * Union type representing all possible cases, handled by Refund handler.
 */
export type RefundParsingResult = RefundEventParsingResult | UnknownEvent;

export namespace RefundParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: RefundParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to RefundFinished type case.
   *
   * Fired when a refund reaches a terminal status (`successful`, `failed`, `error`). The `data` field
   * contains the full Refund object.
   */
  export function isRefundFinishedEvent(
    result: RefundParsingResult
  ): result is RefundWebhookCallback {
    return RefundEventParsingResult.isRefundWebhookCallback(result);
  }
}
