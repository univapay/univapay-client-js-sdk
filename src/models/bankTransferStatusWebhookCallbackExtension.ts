/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BankTransferStatusData,
  bankTransferStatusDataSchema,
} from './bankTransferStatusData.js';

/** Bank-transfer-specific webhook payload extension. */
export interface BankTransferStatusWebhookCallbackExtension {
  /** Data payload for `bank_transfer_status_updated` webhook events. Contains the bank transfer extension fields inlined alongside amount and metadata. */
  data?: BankTransferStatusData;
  additionalProperties?: Record<string, unknown>;
}

export const bankTransferStatusWebhookCallbackExtensionSchema: Schema<BankTransferStatusWebhookCallbackExtension> = lazy(
  () =>
    typedExpandoObject(
      { data: ['data', optional(bankTransferStatusDataSchema)] },
      'additionalProperties',
      optional(unknown())
    )
);
