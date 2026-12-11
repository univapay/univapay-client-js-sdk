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
import {
  TransactionHistoryChargeType,
  transactionHistoryChargeTypeSchema,
} from './transactionHistoryChargeType.js';
import {
  TransactionHistoryMode,
  transactionHistoryModeSchema,
} from './transactionHistoryMode.js';
import {
  TransactionHistoryPaymentType,
  transactionHistoryPaymentTypeSchema,
} from './transactionHistoryPaymentType.js';
import {
  TransactionHistoryStatus,
  transactionHistoryStatusSchema,
} from './transactionHistoryStatus.js';
import {
  TransactionHistoryType,
  transactionHistoryTypeSchema,
} from './transactionHistoryType.js';
import {
  TransactionHistoryUserData,
  transactionHistoryUserDataSchema,
} from './transactionHistoryUserData.js';

/** A single charge or refund row in the merchant's transaction history. */
export interface TransactionHistoryItem {
  /** Store identifier. */
  storeId?: string;
  /** ID of the underlying resource — a charge ID for charge rows, a refund ID for refund rows. */
  resourceId?: string;
  /** ID of the originating charge. `null` for charge rows; set for refund rows. */
  chargeId?: string | null;
  /** Amount, in the currency's minor unit. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Amount, formatted per the currency's display scale. */
  amountFormatted?: number;
  /** Whether this row represents a charge or a refund. */
  type?: TransactionHistoryType;
  /** Status of the underlying resource. Charge rows use the full set of values; refund rows only ever report `pending`, `successful`, `failed`, or `error`. */
  status?: TransactionHistoryStatus;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Timestamp when the underlying resource was created. */
  createdOn?: string;
  /** Environment mode: `live` and `test` reflect the credential used to authenticate, while `live_test` is reserved for privileged callers testing against live-mode data. */
  mode?: TransactionHistoryMode;
  /** Merchant display name. */
  merchantName?: string;
  /** Store display name. */
  storeName?: string;
  /** The payment method used for the underlying charge. */
  paymentType?: TransactionHistoryPaymentType;
  /** Payment-type-specific details for this row. This is a single flat object covering every payment type — the fields actually populated depend on `payment_type` (documented per field below). Fields not applicable to a given payment type are omitted. */
  userData?: TransactionHistoryUserData;
  /** Bank transfer payment status, or `null` when not applicable. */
  bankTransferPaymentStatus?: BankTransferPaymentStatus | null;
  /** Timestamp of the most recent deposit matched against a bank transfer charge. `null` when not applicable. */
  bankTransferLatestDepositDate?: string | null;
  /** ID of the multi-currency-pricing token used, when applicable. `null` when not applicable. */
  mcpTokenId?: string | null;
  /** Charge type, or `null` when not applicable. */
  chargeType?: TransactionHistoryChargeType | null;
  additionalProperties?: Record<string, unknown>;
}

export const transactionHistoryItemSchema: Schema<TransactionHistoryItem> = lazy(
  () =>
    typedExpandoObject(
      {
        storeId: ['store_id', optional(string())],
        resourceId: ['resource_id', optional(string())],
        chargeId: ['charge_id', optional(nullable(string()))],
        amount: ['amount', optional(number())],
        currency: ['currency', optional(string())],
        amountFormatted: ['amount_formatted', optional(number())],
        type: ['type', optional(transactionHistoryTypeSchema)],
        status: ['status', optional(transactionHistoryStatusSchema)],
        metadata: ['metadata', optional(genericMetadataSchema)],
        createdOn: ['created_on', optional(string())],
        mode: ['mode', optional(transactionHistoryModeSchema)],
        merchantName: ['merchant_name', optional(string())],
        storeName: ['store_name', optional(string())],
        paymentType: [
          'payment_type',
          optional(transactionHistoryPaymentTypeSchema),
        ],
        userData: ['user_data', optional(transactionHistoryUserDataSchema)],
        bankTransferPaymentStatus: [
          'bank_transfer_payment_status',
          optional(nullable(bankTransferPaymentStatusSchema)),
        ],
        bankTransferLatestDepositDate: [
          'bank_transfer_latest_deposit_date',
          optional(nullable(string())),
        ],
        mcpTokenId: ['mcp_token_id', optional(nullable(string()))],
        chargeType: [
          'charge_type',
          optional(nullable(transactionHistoryChargeTypeSchema)),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
