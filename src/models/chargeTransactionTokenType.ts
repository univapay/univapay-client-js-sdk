/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ChargeTransactionTokenType
 */
export enum ChargeTransactionTokenType {
  OneTime = 'one_time',
  Subscription = 'subscription',
  Recurring = 'recurring',
}

/**
 * Schema for ChargeTransactionTokenType
 */
export const chargeTransactionTokenTypeSchema: Schema<ChargeTransactionTokenType> = stringEnum(
  ChargeTransactionTokenType
);
