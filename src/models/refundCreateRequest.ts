/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  number,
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

/** Request body for creating a refund against a successful charge. Konbini and bank transfer charges cannot be refunded. */
export interface RefundCreateRequest {
  /** Amount to refund in the smallest currency unit. Must be greater than 0 and not exceed the charge's `charged_amount`. Partial refunds are supported for most payment methods. */
  amount: number;
  /** ISO-4217 currency code. Must exactly match the charge's `charged_currency`. For a currency-converted charge this is the currency the charge was processed in, not the `requested_currency`. */
  currency: string;
  /** The reason for the refund (merchant-settable values). `duplicate`: A duplicate charge was made. `fraud`: The charge is fraudulent. `customer_request`: The customer requested the refund. */
  reason?: RefundReasonRequest;
  /** Optional free-text note about the reason for the refund. */
  message?: string;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  additionalProperties?: Record<string, unknown>;
}

export const refundCreateRequestSchema: Schema<RefundCreateRequest> = lazy(() =>
  typedExpandoObject(
    {
      amount: ['amount', number()],
      currency: ['currency', string()],
      reason: ['reason', optional(refundReasonRequestSchema)],
      message: ['message', optional(string())],
      metadata: ['metadata', optional(genericMetadataSchema)],
    },
    'additionalProperties',
    optional(unknown())
  )
);
