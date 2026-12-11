/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { CancelReason, cancelReasonSchema } from './cancelReason.js';
import { CancelStatus, cancelStatusSchema } from './cancelStatus.js';
import { ChargeMode, chargeModeSchema } from './chargeMode.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import { PaymentError, paymentErrorSchema } from './paymentError.js';

/** Represents a cancellation request for a charge. */
export interface Cancel {
  /** Unique identifier for the cancel. */
  id?: string;
  /** ID of the charge this cancel is associated with. */
  chargeId?: string;
  /** ID of the store. */
  storeId?: string;
  /** Current status of the cancel operation. */
  status?: CancelStatus;
  /** Payment error details, or null if successful. */
  error?: PaymentError | null;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Charge Mode schema. */
  mode?: ChargeMode;
  /** Reason for the cancel, or `null` when none is recorded. Cancels created through the API have no reason. */
  reason?: CancelReason | null;
  /** Timestamp when the cancel was created. */
  createdOn?: string;
  /** Timestamp when the cancel was last updated. */
  updatedOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const cancelSchema: Schema<Cancel> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      chargeId: ['charge_id', optional(string())],
      storeId: ['store_id', optional(string())],
      status: ['status', optional(cancelStatusSchema)],
      error: ['error', optional(nullable(paymentErrorSchema))],
      metadata: ['metadata', optional(genericMetadataSchema)],
      mode: ['mode', optional(chargeModeSchema)],
      reason: ['reason', optional(nullable(cancelReasonSchema))],
      createdOn: ['created_on', optional(string())],
      updatedOn: ['updated_on', optional(string())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
