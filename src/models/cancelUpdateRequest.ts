/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';

/** Request body for updating a cancel. Only `metadata` is settable by merchants. All fields are optional; omitted fields are left unchanged. */
export interface CancelUpdateRequest {
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  additionalProperties?: Record<string, unknown>;
}

export const cancelUpdateRequestSchema: Schema<CancelUpdateRequest> = lazy(() =>
  typedExpandoObject(
    { metadata: ['metadata', optional(genericMetadataSchema)] },
    'additionalProperties',
    optional(unknown())
  )
);
