/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { lazy, optional, Schema, typedExpandoObject } from '../schema.js';
import {
  GenericMetadataValue,
  genericMetadataValueSchema,
} from './containers/genericMetadataValue.js';

/** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
export interface GenericMetadata {
  /** Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. */
  orderId?: GenericMetadataValue;
  /** Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. */
  univapayName?: GenericMetadataValue;
  /** Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. */
  univapayPhoneNumber?: GenericMetadataValue;
  additionalProperties?: Record<string, GenericMetadataValue>;
}

export const genericMetadataSchema: Schema<GenericMetadata> = lazy(() =>
  typedExpandoObject(
    {
      orderId: ['order_id', optional(genericMetadataValueSchema)],
      univapayName: ['univapay-name', optional(genericMetadataValueSchema)],
      univapayPhoneNumber: [
        'univapay-phone-number',
        optional(genericMetadataValueSchema),
      ],
    },
    'additionalProperties',
    genericMetadataValueSchema
  )
);
