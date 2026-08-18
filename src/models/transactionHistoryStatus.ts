/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryStatus
 */
export enum TransactionHistoryStatus {
  Pending = 'pending',
  Authorized = 'authorized',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
  Canceled = 'canceled',
  Awaiting = 'awaiting',
}

/**
 * Schema for TransactionHistoryStatus
 */
export const transactionHistoryStatusSchema: Schema<TransactionHistoryStatus> = stringEnum(
  TransactionHistoryStatus
);
