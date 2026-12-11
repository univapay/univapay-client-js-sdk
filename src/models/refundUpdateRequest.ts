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
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import {
  RefundReasonRequest,
  refundReasonRequestSchema,
} from './refundReasonRequest.js';

/** Request body for updating a refund. All fields are optional. Omitted fields are left unchanged. */
export interface RefundUpdateRequest {
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Update or clear the refund note. Send `null` to remove. */
  message?: string | null;
  /** Merchant-settable refund reason, or `null` to remove it during update. */
  reason?: RefundReasonRequest | null;
  additionalProperties?: Record<string, unknown>;
}

export const refundUpdateRequestSchema: Schema<RefundUpdateRequest> = lazy(() =>
  typedExpandoObject(
    {
      metadata: ['metadata', optional(genericMetadataSchema)],
      message: ['message', optional(nullable(string()))],
      reason: ['reason', optional(nullable(refundReasonRequestSchema))],
    },
    'additionalProperties',
    optional(unknown())
  )
);
