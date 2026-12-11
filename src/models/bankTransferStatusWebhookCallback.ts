/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BankTransferEvent,
  bankTransferEventSchema,
} from './bankTransferEvent.js';
import {
  BankTransferStatusData,
  bankTransferStatusDataSchema,
} from './bankTransferStatusData.js';

/** Webhook envelope whose `data` payload is a BankTransferStatusData resource. */
export interface BankTransferStatusWebhookCallback {
  /** Event type discriminator — always `bank_transfer_status_updated` for this callback. */
  event?: BankTransferEvent;
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  /** Data payload for `bank_transfer_status_updated` webhook events. Contains the bank transfer extension fields inlined alongside amount and metadata. */
  data?: BankTransferStatusData;
  additionalProperties?: Record<string, unknown>;
}

export const bankTransferStatusWebhookCallbackSchema: Schema<BankTransferStatusWebhookCallback> = lazy(
  () =>
    typedExpandoObject(
      {
        event: ['event', optional(bankTransferEventSchema)],
        id: ['id', optional(string())],
        createdOn: ['created_on', optional(string())],
        data: ['data', optional(bankTransferStatusDataSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
