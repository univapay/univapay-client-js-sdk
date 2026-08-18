/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TransactionHistoryRefundReason,
  transactionHistoryRefundReasonSchema,
} from './transactionHistoryRefundReason.js';
import {
  TransactionHistoryRefundStatus,
  transactionHistoryRefundStatusSchema,
} from './transactionHistoryRefundStatus.js';

/** A single refund issued against the charge this row describes. */
export interface TransactionHistoryRefund {
  /** Unique identifier of the refund. */
  refundId?: string;
  /** Refunded amount, in the currency's minor unit. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Refunded amount, formatted per the currency's display scale. */
  amountFormatted?: number;
  /** Status of a single refund entry. */
  status?: TransactionHistoryRefundStatus;
  /** Reason code for a refund. */
  reason?: TransactionHistoryRefundReason;
  additionalProperties?: Record<string, unknown>;
}

export const transactionHistoryRefundSchema: Schema<TransactionHistoryRefund> = typedExpandoObject(
  {
    refundId: ['refund_id', optional(string())],
    amount: ['amount', optional(number())],
    currency: ['currency', optional(string())],
    amountFormatted: ['amount_formatted', optional(number())],
    status: ['status', optional(transactionHistoryRefundStatusSchema)],
    reason: ['reason', optional(transactionHistoryRefundReasonSchema)],
  },
  'additionalProperties',
  optional(unknown())
);
