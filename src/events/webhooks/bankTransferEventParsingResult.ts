/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  BankTransferStatusWebhookCallback,
  bankTransferStatusWebhookCallbackSchema,
} from '../../models/bankTransferStatusWebhookCallback.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type BankTransferEventParsingResult = BankTransferStatusWebhookCallback;

const discriminatorMap = {
  'bank_transfer_status_updated': bankTransferStatusWebhookCallbackSchema,
};

export const bankTransferEventParsingResultSchema: Schema<BankTransferEventParsingResult> = lazy(
  () =>
    oneOf([bankTransferStatusWebhookCallbackSchema], discriminatorMap, 'event')
);

export namespace BankTransferEventParsingResult {
  /**
   * Validation method to narrow down union type to BankTransferStatusWebhookCallback type case.
   *
   * Fired when the deposit status of a bank transfer charge changes to `insufficient` (short deposit).
   * The `data` field contains a `BankTransferStatusData` object with the extension record, deposit
   * amounts, and originating charge/token metadata.
   */
  export function isBankTransferStatusWebhookCallback(
    value: unknown
  ): value is BankTransferStatusWebhookCallback {
    return isMappedValueValidForSchema(
      value,
      bankTransferStatusWebhookCallbackSchema
    );
  }
}
