/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ChargeStatus
 */
export enum ChargeStatus {
  Pending = 'pending',
  Awaiting = 'awaiting',
  Authorized = 'authorized',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
  Canceled = 'canceled',
}

/**
 * Schema for ChargeStatus
 */
export const chargeStatusSchema: Schema<ChargeStatus> = stringEnum(
  ChargeStatus
);
