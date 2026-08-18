/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryMode
 */
export enum TransactionHistoryMode {
  Live = 'live',
  Test = 'test',
  LiveTest = 'live_test',
}

/**
 * Schema for TransactionHistoryMode
 */
export const transactionHistoryModeSchema: Schema<TransactionHistoryMode> = stringEnum(
  TransactionHistoryMode
);
