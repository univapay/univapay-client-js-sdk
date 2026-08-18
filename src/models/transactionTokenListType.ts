/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenListType
 */
export enum TransactionTokenListType {
  Subscription = 'subscription',
  Recurring = 'recurring',
}

/**
 * Schema for TransactionTokenListType
 */
export const transactionTokenListTypeSchema: Schema<TransactionTokenListType> = stringEnum(
  TransactionTokenListType
);
