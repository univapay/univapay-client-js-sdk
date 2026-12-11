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
  TransactionTokenMetadataAdditionalProperties,
  transactionTokenMetadataAdditionalPropertiesSchema,
} from './containers/transactionTokenMetadataAdditionalProperties.js';
import {
  TokenResponsePaidyData,
  tokenResponsePaidyDataSchema,
} from './tokenResponsePaidyData.js';
import {
  TransactionTokenMode,
  transactionTokenModeSchema,
} from './transactionTokenMode.js';
import {
  TransactionTokenType,
  transactionTokenTypeSchema,
} from './transactionTokenType.js';

/** Stored transaction token resource for a `paidy` payment type. Created through the hosted widget only; it cannot be created via `POST /tokens`. */
export interface PaidyTransactionToken {
  /** Unique identifier. */
  id?: string;
  /** Store identifier. */
  storeId?: string;
  /** Customer email address. */
  email?: string | null;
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
  /** Payment method type. Always `paidy` for this variant. */
  paymentType: string;
  /** Token Response Paidy Data schema. */
  data: TokenResponsePaidyData;
  additionalProperties?: Record<string, unknown>;
}

export const paidyTransactionTokenSchema: Schema<PaidyTransactionToken> = lazy(
  () =>
    typedExpandoObject(
      {
        id: ['id', optional(string())],
        storeId: ['store_id', optional(string())],
        email: ['email', optional(nullable(string()))],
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
        paymentType: ['payment_type', string()],
        data: ['data', tokenResponsePaidyDataSchema],
      },
      'additionalProperties',
      optional(unknown())
    )
);
