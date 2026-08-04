/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenType
 */
export enum TransactionTokenType {
  OneTime = 'one_time',
  Subscription = 'subscription',
  Recurring = 'recurring',
}

/**
 * Schema for TransactionTokenType
 */
export const transactionTokenTypeSchema: Schema<TransactionTokenType> = stringEnum(
  TransactionTokenType
);
