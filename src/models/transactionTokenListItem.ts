/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TransactionTokenListItemUserData,
  transactionTokenListItemUserDataSchema,
} from './transactionTokenListItemUserData.js';

/** Transaction token entry returned in list responses. */
export interface TransactionTokenListItem {
  /** Unique identifier. */
  id?: string;
  /** Store identifier. */
  storeId?: string;
  /** Merchant display name. */
  merchantName?: string;
  /** Store display name. */
  storeName?: string;
  /** Customer email address. */
  email?: string;
  /** Payment method type. */
  paymentType?: string;
  /** Whether the resource is active. */
  active?: boolean;
  /** Processing mode for the resource. */
  mode?: string;
  /** Type of the resource. */
  type?: string;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  /** Transaction Token List Item User Data schema. */
  userData?: TransactionTokenListItemUserData;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenListItemSchema: Schema<TransactionTokenListItem> = lazy(
  () =>
    typedExpandoObject(
      {
        id: ['id', optional(string())],
        storeId: ['store_id', optional(string())],
        merchantName: ['merchant_name', optional(string())],
        storeName: ['store_name', optional(string())],
        email: ['email', optional(string())],
        paymentType: ['payment_type', optional(string())],
        active: ['active', optional(boolean())],
        mode: ['mode', optional(string())],
        type: ['type', optional(string())],
        createdOn: ['created_on', optional(string())],
        updatedOn: ['updated_on', optional(string())],
        userData: [
          'user_data',
          optional(transactionTokenListItemUserDataSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
