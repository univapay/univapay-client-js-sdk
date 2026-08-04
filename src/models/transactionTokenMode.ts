/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenMode
 */
export enum TransactionTokenMode {
  Live = 'live',
  Test = 'test',
}

/**
 * Schema for TransactionTokenMode
 */
export const transactionTokenModeSchema: Schema<TransactionTokenMode> = stringEnum(
  TransactionTokenMode
);
