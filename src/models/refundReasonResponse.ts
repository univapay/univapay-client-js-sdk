/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for RefundReasonResponse
 */
export enum RefundReasonResponse {
  Duplicate = 'duplicate',
  Fraud = 'fraud',
  CustomerRequest = 'customer_request',
  SystemFailure = 'system_failure',
  AdminInitiatedSilent = 'admin_initiated_silent',
  Chargeback = 'chargeback',
  ChargebackFeeExempt = 'chargeback_fee_exempt',
  ChargebackReverse = 'chargeback_reverse',
}

/**
 * Schema for RefundReasonResponse
 */
export const refundReasonResponseSchema: Schema<RefundReasonResponse> = stringEnum(
  RefundReasonResponse
);
