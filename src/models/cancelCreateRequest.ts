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

/** Request body to create a cancel for a charge. Only `metadata` is accepted; all other fields are determined server-side. The charge must be in a cancellable state. */
export interface CancelCreateRequest {
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  additionalProperties?: Record<string, unknown>;
}

export const cancelCreateRequestSchema: Schema<CancelCreateRequest> = lazy(() =>
  typedExpandoObject(
    { metadata: ['metadata', optional(genericMetadataSchema)] },
    'additionalProperties',
    optional(unknown())
  )
);
