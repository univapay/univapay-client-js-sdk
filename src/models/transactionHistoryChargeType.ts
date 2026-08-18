/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryChargeType
 */
export enum TransactionHistoryChargeType {
  Normal = 'normal',
  CvvAuth = 'cvv_auth',
}

/**
 * Schema for TransactionHistoryChargeType
 */
export const transactionHistoryChargeTypeSchema: Schema<TransactionHistoryChargeType> = stringEnum(
  TransactionHistoryChargeType
);
