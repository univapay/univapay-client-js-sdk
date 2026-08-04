/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { optional, Schema, string, typedExpandoObject } from '../schema.js';
import {
  TransactionTokenCreateMetadataProps,
  transactionTokenCreateMetadataPropsSchema,
} from './containers/transactionTokenCreateMetadataProps.js';

/** A free-form dictionary for custom metadata. */
export interface TransactionTokenCreateRequestMetadata {
  /** Any arbitrary value (Free format). */
  univapayReferenceId?: string;
  /** Customer ID. */
  univapayCustomerId?: string;
  /** Consumer name passed to payment processors that require it (e.g., konbini, bank transfer). */
  univapayName?: string;
  /** Consumer phone number passed to payment processors that require it. */
  univapayPhoneNumber?: string;
  additionalProperties?: Record<string, TransactionTokenCreateMetadataProps>;
}

export const transactionTokenCreateRequestMetadataSchema: Schema<TransactionTokenCreateRequestMetadata> = typedExpandoObject(
  {
    univapayReferenceId: ['univapay-reference-id', optional(string())],
    univapayCustomerId: ['univapay-customer-id', optional(string())],
    univapayName: ['univapay-name', optional(string())],
    univapayPhoneNumber: ['univapay-phone-number', optional(string())],
  },
  'additionalProperties',
  transactionTokenCreateMetadataPropsSchema
);
