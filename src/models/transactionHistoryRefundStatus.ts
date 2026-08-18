/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryRefundStatus
 */
export enum TransactionHistoryRefundStatus {
  Pending = 'pending',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
}

/**
 * Schema for TransactionHistoryRefundStatus
 */
export const transactionHistoryRefundStatusSchema: Schema<TransactionHistoryRefundStatus> = stringEnum(
  TransactionHistoryRefundStatus
);
