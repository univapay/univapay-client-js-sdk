/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CancelStatus
 */
export enum CancelStatus {
  Pending = 'pending',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
}

/**
 * Schema for CancelStatus
 */
export const cancelStatusSchema: Schema<CancelStatus> = stringEnum(
  CancelStatus
);
