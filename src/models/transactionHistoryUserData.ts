/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TransactionHistoryRefund,
  transactionHistoryRefundSchema,
} from './transactionHistoryRefund.js';
import {
  TransactionHistoryRefundReason,
  transactionHistoryRefundReasonSchema,
} from './transactionHistoryRefundReason.js';
import {
  TransactionHistoryServiceProvider,
  transactionHistoryServiceProviderSchema,
} from './transactionHistoryServiceProvider.js';
import {
  TransactionHistoryType,
  transactionHistoryTypeSchema,
} from './transactionHistoryType.js';

/** Payment-type-specific details for this row. This is a single flat object covering every payment type — the fields actually populated depend on `payment_type` (documented per field below). Fields not applicable to a given payment type are omitted. */
export interface TransactionHistoryUserData {
  /** Whether this row represents a charge or a refund. */
  type?: TransactionHistoryType;
  /** Cardholder name. Present for `card` and `apple_pay` rows only. */
  cardholderName?: string;
  /** Cardholder/customer email address. Present for every payment type except `konbini`'s legacy alias fields; always non-null for `bank_transfer` rows, nullable for every other type. */
  cardholderEmailAddress?: string | null;
  /** Cardholder phone number. Present for `paidy` rows only. */
  cardholderPhoneNumber?: string | null;
  /** Customer name as entered at checkout. Present for `konbini` rows only (empty string when not provided). */
  customerName?: string;
  /** Legacy duplicate of `brand`. Present for `konbini` rows only. */
  convenienceStore?: string;
  /** Raw brand identifier for the payment method. Present for every payment type; the value set is payment-type-specific (e.g. card brands for `card`/`apple_pay`, QR brands for `qr_scan`/`qr_merchant`, online-wallet brands for `online`, convenience-store brands for `konbini`, `paidy` for `paidy` rows). Nullable for `qr_scan`, `qr_merchant`, and `online`; always non-null for the other types. */
  brand?: string | null;
  /** Raw gateway identifier that processed the payment. Present for every payment type. */
  gateway?: string | null;
  /** Service provider, or `null` when not reported. */
  serviceProvider?: TransactionHistoryServiceProvider | null;
  /** Refunds issued against this charge. Present for charge rows only (`type: charge`); absent for refund rows. */
  refunds?: TransactionHistoryRefund[];
  /** Refund reason, or `null` when unset. */
  reason?: TransactionHistoryRefundReason | null;
  additionalProperties?: Record<string, unknown>;
}

export const transactionHistoryUserDataSchema: Schema<TransactionHistoryUserData> = lazy(
  () =>
    typedExpandoObject(
      {
        type: ['type', optional(transactionHistoryTypeSchema)],
        cardholderName: ['cardholder_name', optional(string())],
        cardholderEmailAddress: [
          'cardholder_email_address',
          optional(nullable(string())),
        ],
        cardholderPhoneNumber: [
          'cardholder_phone_number',
          optional(nullable(string())),
        ],
        customerName: ['customer_name', optional(string())],
        convenienceStore: ['convenience_store', optional(string())],
        brand: ['brand', optional(nullable(string()))],
        gateway: ['gateway', optional(nullable(string()))],
        serviceProvider: [
          'service_provider',
          optional(nullable(transactionHistoryServiceProviderSchema)),
        ],
        refunds: ['refunds', optional(array(transactionHistoryRefundSchema))],
        reason: [
          'reason',
          optional(nullable(transactionHistoryRefundReasonSchema)),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
