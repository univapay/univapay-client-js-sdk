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
  /** Amount to refund in the smallest currency unit. Must be greater than 0 and not exceed the charged amount. Partial refunds are supported for most payment methods. */
  amount: number;
  /** ISO-4217 currency code. Must exactly match the currency of the original charge. */
  currency: string;
  /** The reason for the refund (merchant-settable values). `duplicate`: A duplicate charge was made. `fraud`: The charge is fraudulent. `customer_request`: The customer requested the refund. */
  reason?: RefundReasonRequest;
  /** Optional free-text note about the reason for the refund. */
  message?: string;
  /** A free-form dictionary for custom metadata. */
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
