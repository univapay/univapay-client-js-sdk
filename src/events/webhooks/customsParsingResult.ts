/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { CustomsDeclarationWebhookCallback } from '../../models/customsDeclarationWebhookCallback';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { CustomsEventParsingResult } from './customsEventParsingResult';

/**
 * Union type representing all possible cases, handled by Customs handler.
 */
export type CustomsParsingResult = CustomsEventParsingResult | UnknownEvent;

export namespace CustomsParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: CustomsParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to CustomsDeclarationFinished type case.
   *
   * Fired when a customs declaration associated with a charge reaches a terminal state. The `data` field
   * contains the CustomsDeclaration resource returned by the backend formatter.
   */
  export function isCustomsDeclarationFinishedEvent(
    result: CustomsParsingResult
  ): result is CustomsDeclarationWebhookCallback {
    return CustomsEventParsingResult.isCustomsDeclarationWebhookCallback(
      result
    );
  }
}
