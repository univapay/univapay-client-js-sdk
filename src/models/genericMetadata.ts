/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { optional, Schema, string, typedExpandoObject } from '../schema.js';
import {
  GenericMetadataValue,
  genericMetadataValueSchema,
} from './containers/genericMetadataValue.js';

/** A free-form dictionary for custom metadata. */
export interface GenericMetadata {
  /** Example of a custom metadata key. */
  orderId?: string;
  /** Consumer name passed to payment processors that require it (e.g., konbini, bank transfer). */
  univapayName?: string;
  /** Consumer phone number passed to payment processors that require it. */
  univapayPhoneNumber?: string;
  additionalProperties?: Record<string, GenericMetadataValue>;
}

export const genericMetadataSchema: Schema<GenericMetadata> = typedExpandoObject(
  {
    orderId: ['order_id', optional(string())],
    univapayName: ['univapay-name', optional(string())],
    univapayPhoneNumber: ['univapay-phone-number', optional(string())],
  },
  'additionalProperties',
  genericMetadataValueSchema
);
