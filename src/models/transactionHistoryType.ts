/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryType
 */
export enum TransactionHistoryType {
  Charge = 'charge',
  Refund = 'refund',
}

/**
 * Schema for TransactionHistoryType
 */
export const transactionHistoryTypeSchema: Schema<TransactionHistoryType> = stringEnum(
  TransactionHistoryType
);
