/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for RefundStatus
 */
export enum RefundStatus {
  Pending = 'pending',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
}

/**
 * Schema for RefundStatus
 */
export const refundStatusSchema: Schema<RefundStatus> = stringEnum(
  RefundStatus
);
