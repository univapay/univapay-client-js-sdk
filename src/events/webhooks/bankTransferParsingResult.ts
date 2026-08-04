/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { BankTransferStatusWebhookCallback } from '../../models/bankTransferStatusWebhookCallback';
import { isUnknownEvent, UnknownEvent } from '../unknownEvent';
import { BankTransferEventParsingResult } from './bankTransferEventParsingResult';

/**
 * Union type representing all possible cases, handled by BankTransfer handler.
 */
export type BankTransferParsingResult =
  | BankTransferEventParsingResult
  | UnknownEvent;

export namespace BankTransferParsingResult {
  /**
   * Validation method to narrow down the parsing result
   *
   * to an UnknownEvent type case.
   */
  export function isEventTypeUnknown(
    result: BankTransferParsingResult
  ): result is UnknownEvent {
    return isUnknownEvent(result);
  }

  /**
   * Validation method to narrow down union type to BankTransferStatusUpdated type case.
   *
   * Fired when the payment status of a bank transfer charge changes (e.g., when a deposit is received
   * and matched against the expected amount). The `data` field contains a `BankTransferStatusData`
   * object with the extension record, deposit amounts, and originating charge/token metadata.
   */
  export function isBankTransferStatusUpdatedEvent(
    result: BankTransferParsingResult
  ): result is BankTransferStatusWebhookCallback {
    return BankTransferEventParsingResult.isBankTransferStatusWebhookCallback(
      result
    );
  }
}
