/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BankTransferPaymentStatus,
  bankTransferPaymentStatusSchema,
} from './bankTransferPaymentStatus.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';

/** Data payload for `bank_transfer_status_updated` webhook events. Contains the bank transfer extension fields inlined alongside amount and metadata. */
export interface BankTransferStatusData {
  /** Bank transfer charge extension ID. */
  id?: string | null;
  /** ID of the associated charge. */
  chargeId?: string;
  /** Payment status of a bank transfer charge. */
  paymentStatus?: BankTransferPaymentStatus;
  /** Date of the most recent deposit. */
  latestDepositDate?: string | null;
  /** When the bank transfer extension record was created. */
  createdOn?: string | null;
  /** Amount of the most recent deposit in minor currency units. */
  latestDepositAmount?: number | null;
  /** Current outstanding balance in minor currency units. */
  balance?: number | null;
  /** ISO 4217 currency code. */
  currency?: string;
  /** Total charge amount in minor currency units. */
  amount?: number;
  /** Difference between paid and expected amount (positive = over, negative = under). */
  amountDifference?: number | null;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  tokenMetadata?: GenericMetadata;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  chargeMetadata?: GenericMetadata;
  additionalProperties?: Record<string, unknown>;
}

export const bankTransferStatusDataSchema: Schema<BankTransferStatusData> = lazy(
  () =>
    typedExpandoObject(
      {
        id: ['id', optional(nullable(string()))],
        chargeId: ['charge_id', optional(string())],
        paymentStatus: [
          'payment_status',
          optional(bankTransferPaymentStatusSchema),
        ],
        latestDepositDate: [
          'latest_deposit_date',
          optional(nullable(string())),
        ],
        createdOn: ['created_on', optional(nullable(string()))],
        latestDepositAmount: [
          'latest_deposit_amount',
          optional(nullable(number())),
        ],
        balance: ['balance', optional(nullable(number()))],
        currency: ['currency', optional(string())],
        amount: ['amount', optional(number())],
        amountDifference: ['amount_difference', optional(nullable(number()))],
        tokenMetadata: ['token_metadata', optional(genericMetadataSchema)],
        chargeMetadata: ['charge_metadata', optional(genericMetadataSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
