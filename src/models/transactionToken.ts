/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  dict,
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TransactionTokenData,
  transactionTokenDataSchema,
} from './containers/transactionTokenData.js';
import {
  TransactionTokenMetadataAdditionalProperties,
  transactionTokenMetadataAdditionalPropertiesSchema,
} from './containers/transactionTokenMetadataAdditionalProperties.js';
import {
  TransactionTokenMode,
  transactionTokenModeSchema,
} from './transactionTokenMode.js';
import {
  TransactionTokenPaymentType,
  transactionTokenPaymentTypeSchema,
} from './transactionTokenPaymentType.js';
import {
  TransactionTokenType,
  transactionTokenTypeSchema,
} from './transactionTokenType.js';

/** Stored transaction token resource. */
export interface TransactionToken {
  /** Unique identifier. */
  id?: string;
  /** Store identifier. */
  storeId?: string;
  /** Customer email address. */
  email?: string | null;
  /** Transaction Token Payment Type schema. */
  paymentType?: TransactionTokenPaymentType;
  /** Whether the resource is active. */
  active?: boolean;
  /** Transaction Token Mode schema. */
  mode?: TransactionTokenMode;
  /** Transaction Token Type schema. */
  type?: TransactionTokenType;
  /** Usage limit applied to the token. */
  usageLimit?: string | null;
  /** Whether the token has been confirmed. */
  confirmed?: boolean | null;
  /** Arbitrary key-value metadata. */
  metadata?: Record<string, TransactionTokenMetadataAdditionalProperties>;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  /** Timestamp when the token was last used. */
  lastUsedOn?: string | null;
  /** Transaction token data payload. The actual structure depends on `payment_type` — card, konbini, online (QR / 3DS), or bank transfer. */
  data?: TransactionTokenData;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenSchema: Schema<TransactionToken> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      storeId: ['store_id', optional(string())],
      email: ['email', optional(nullable(string()))],
      paymentType: [
        'payment_type',
        optional(transactionTokenPaymentTypeSchema),
      ],
      active: ['active', optional(boolean())],
      mode: ['mode', optional(transactionTokenModeSchema)],
      type: ['type', optional(transactionTokenTypeSchema)],
      usageLimit: ['usage_limit', optional(nullable(string()))],
      confirmed: ['confirmed', optional(nullable(boolean()))],
      metadata: [
        'metadata',
        optional(dict(transactionTokenMetadataAdditionalPropertiesSchema)),
      ],
      createdOn: ['created_on', optional(string())],
      updatedOn: ['updated_on', optional(string())],
      lastUsedOn: ['last_used_on', optional(nullable(string()))],
      data: ['data', optional(transactionTokenDataSchema)],
    },
    'additionalProperties',
    optional(unknown())
  )
);
