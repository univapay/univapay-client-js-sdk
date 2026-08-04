/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenCreateRequestType
 */
export enum TransactionTokenCreateRequestType {
  OneTime = 'one_time',
  Subscription = 'subscription',
  Recurring = 'recurring',
}

/**
 * Schema for TransactionTokenCreateRequestType
 */
export const transactionTokenCreateRequestTypeSchema: Schema<TransactionTokenCreateRequestType> = stringEnum(
  TransactionTokenCreateRequestType
);
