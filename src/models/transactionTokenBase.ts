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
  TransactionTokenMode,
  transactionTokenModeSchema,
} from './transactionTokenMode.js';
import {
  TransactionTokenType,
  transactionTokenTypeSchema,
} from './transactionTokenType.js';

/** Fields common to every stored transaction token, regardless of payment type. Deliberately excludes `payment_type` and `data` — each concrete payment type layers those on top with `data` pinned to its own shape; see `TransactionToken` for the discriminated union that ties them together. */
export interface TransactionTokenBase {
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
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenBaseSchema: Schema<TransactionTokenBase> = lazy(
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
      },
      'additionalProperties',
      optional(unknown())
    )
);
