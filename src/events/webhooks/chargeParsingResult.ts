/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ChargeWebhookEvent } from '../../models/chargeWebhookEvent';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { ChargeEventParsingResult } from './chargeEventParsingResult';

/**
 * Union type representing all possible cases, handled by Charge handler.
 */
export type ChargeParsingResult = ChargeEventParsingResult | UnknownEvent;

export namespace ChargeParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: ChargeParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to ChargeUpdated type case.
   *
   * Fired whenever a charge transitions to a new status (e.g., `pending` → `awaiting`). The `data` field
   * contains the full Charge object at the time of the event.
   */
  export function isChargeUpdatedEvent(
    result: ChargeParsingResult
  ): result is ChargeWebhookEvent {
    return ChargeEventParsingResult.isChargeWebhookEvent(result);
  }

  /**
   * Validation method to narrow down union type to ChargeFinished type case.
   *
   * Fired when a charge reaches a terminal status (`successful`, `failed`, `error`). The `data` field
   * contains the full Charge object.
   */
  export function isChargeFinishedEvent(
    result: ChargeParsingResult
  ): result is ChargeWebhookEvent {
    return ChargeEventParsingResult.isChargeWebhookEvent(result);
  }
}
