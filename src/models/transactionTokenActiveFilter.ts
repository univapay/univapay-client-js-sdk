/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenActiveFilter
 */
export enum TransactionTokenActiveFilter {
  Active = 'active',
  Inactive = 'inactive',
  All = 'all',
}

/**
 * Schema for TransactionTokenActiveFilter
 */
export const transactionTokenActiveFilterSchema: Schema<TransactionTokenActiveFilter> = stringEnum(
  TransactionTokenActiveFilter
);
