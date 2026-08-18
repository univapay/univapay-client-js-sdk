/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryRefundReason
 */
export enum TransactionHistoryRefundReason {
  Duplicate = 'duplicate',
  Fraud = 'fraud',
  CustomerRequest = 'customer_request',
  SystemFailure = 'system_failure',
  Chargeback = 'chargeback',
  ChargebackFeeExempt = 'chargeback_fee_exempt',
  ChargebackReverse = 'chargeback_reverse',
}

/**
 * Schema for TransactionHistoryRefundReason
 */
export const transactionHistoryRefundReasonSchema: Schema<TransactionHistoryRefundReason> = stringEnum(
  TransactionHistoryRefundReason
);
