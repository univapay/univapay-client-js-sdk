/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CancelReason
 */
export enum CancelReason {
  Expired = 'expired',
  CustomerRequest = 'customer_request',
}

/**
 * Schema for CancelReason
 */
export const cancelReasonSchema: Schema<CancelReason> = stringEnum(
  CancelReason
);
