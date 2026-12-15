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
import {
  TransactionTokenCreateRequestData,
  transactionTokenCreateRequestDataSchema,
} from './containers/transactionTokenCreateRequestData.js';
import {
  TransactionTokenCreateRequestMetadata,
  transactionTokenCreateRequestMetadataSchema,
} from './transactionTokenCreateRequestMetadata.js';
import {
  TransactionTokenCreateRequestPaymentType,
  transactionTokenCreateRequestPaymentTypeSchema,
} from './transactionTokenCreateRequestPaymentType.js';
import {
  TransactionTokenCreateRequestType,
  transactionTokenCreateRequestTypeSchema,
} from './transactionTokenCreateRequestType.js';

/** Request payload for creating a transaction token, which represents a payment method to charge against. */
export interface TransactionTokenCreateRequest {
  /** Transaction Token Create Request Payment Type schema. */
  paymentType: TransactionTokenCreateRequestPaymentType;
  /** Token type to create. The allowed values depend on `payment_type`: `card` accepts all three types; `bank_transfer` accepts `one_time` and `recurring`; `konbini` and `online` accept `one_time`. Other combinations are rejected with `INVALID_TOKEN_TYPE` on the `type` field. */
  type: TransactionTokenCreateRequestType;
  /** Customer email address. Required when `payment_type` is `card`, `konbini` or `bank_transfer`. */
  email?: string;
  /** Usage limit applied to the token. */
  usageLimit?: string;
  /** Consumer's IPv4 address. **Required** when `data.brand` is `we_chat_online` and `data.call_method` is `web` or `http_get`. */
  ipAddress?: string;
  /** A free-form dictionary for custom metadata. */
  metadata?: TransactionTokenCreateRequestMetadata;
  /** Transaction Token Create Request Data schema. */
  data: TransactionTokenCreateRequestData;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenCreateRequestSchema: Schema<TransactionTokenCreateRequest> = lazy(
  () =>
    typedExpandoObject(
      {
        paymentType: [
          'payment_type',
          transactionTokenCreateRequestPaymentTypeSchema,
        ],
        type: ['type', transactionTokenCreateRequestTypeSchema],
        email: ['email', optional(string())],
        usageLimit: ['usage_limit', optional(string())],
        ipAddress: ['ip_address', optional(string())],
        metadata: [
          'metadata',
          optional(transactionTokenCreateRequestMetadataSchema),
        ],
        data: ['data', transactionTokenCreateRequestDataSchema],
      },
      'additionalProperties',
      optional(unknown())
    )
);
