/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for RefundReasonRequest
 */
export enum RefundReasonRequest {
  Duplicate = 'duplicate',
  Fraud = 'fraud',
  CustomerRequest = 'customer_request',
}

/**
 * Schema for RefundReasonRequest
 */
export const refundReasonRequestSchema: Schema<RefundReasonRequest> = stringEnum(
  RefundReasonRequest
);
