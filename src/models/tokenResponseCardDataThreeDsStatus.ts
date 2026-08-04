/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TokenResponseCardDataThreeDsStatus
 */
export enum TokenResponseCardDataThreeDsStatus {
  Pending = 'pending',
  Awaiting = 'awaiting',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
}

/**
 * Schema for TokenResponseCardDataThreeDsStatus
 */
export const tokenResponseCardDataThreeDsStatusSchema: Schema<TokenResponseCardDataThreeDsStatus> = stringEnum(
  TokenResponseCardDataThreeDsStatus
);
