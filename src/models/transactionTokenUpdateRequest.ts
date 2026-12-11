/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import {
  TransactionTokenUpdateRequestData,
  transactionTokenUpdateRequestDataSchema,
} from './transactionTokenUpdateRequestData.js';

/** Request payload for updating a transaction token. */
export interface TransactionTokenUpdateRequest {
  /** Customer email address. */
  email?: string;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Transaction Token Update Request Data schema. */
  data?: TransactionTokenUpdateRequestData;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenUpdateRequestSchema: Schema<TransactionTokenUpdateRequest> = lazy(
  () =>
    typedExpandoObject(
      {
        email: ['email', optional(string())],
        metadata: ['metadata', optional(genericMetadataSchema)],
        data: ['data', optional(transactionTokenUpdateRequestDataSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
