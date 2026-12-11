/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { ChargeMode, chargeModeSchema } from './chargeMode.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import { PaymentError, paymentErrorSchema } from './paymentError.js';
import {
  RefundReasonResponse,
  refundReasonResponseSchema,
} from './refundReasonResponse.js';
import { RefundStatus, refundStatusSchema } from './refundStatus.js';

/** Represents a refund issued against a charge. */
export interface Refund {
  /** Unique identifier. */
  id?: string;
  /** Store identifier. */
  storeId?: string;
  /** Charge identifier. */
  chargeId?: string;
  /** Current status of the refund. `pending`: The refund has been created and is being processed. `successful`: The refund was processed successfully. `failed`: The refund was rejected by the gateway. `error`: An unexpected error occurred during processing. */
  status?: RefundStatus;
  /** Refund amount in the smallest currency unit (e.g., cents for USD, yen for JPY). */
  amount?: number;
  /** ISO-4217 currency code. Must match the charged currency. */
  currency?: string;
  /** Refund amount formatted for display. */
  amountFormatted?: number;
  /** Refund reason returned by the API, or `null` when unset. */
  reason?: RefundReasonResponse | null;
  /** Optional free-text note about the refund. */
  message?: string | null;
  /** Payment error details, or null if successful. */
  error?: PaymentError | null;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Charge Mode schema. */
  mode?: ChargeMode;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const refundSchema: Schema<Refund> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      storeId: ['store_id', optional(string())],
      chargeId: ['charge_id', optional(string())],
      status: ['status', optional(refundStatusSchema)],
      amount: ['amount', optional(number())],
      currency: ['currency', optional(string())],
      amountFormatted: ['amount_formatted', optional(number())],
      reason: ['reason', optional(nullable(refundReasonResponseSchema))],
      message: ['message', optional(nullable(string()))],
      error: ['error', optional(nullable(paymentErrorSchema))],
      metadata: ['metadata', optional(genericMetadataSchema)],
      mode: ['mode', optional(chargeModeSchema)],
      createdOn: ['created_on', optional(string())],
      updatedOn: ['updated_on', optional(string())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
