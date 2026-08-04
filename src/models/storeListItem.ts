/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Store row returned by store list queries. */
export interface StoreListItem {
  /** Store identifier. */
  id?: string;
  /** Store display name. */
  name?: string;
  /** Merchant display name associated with the store row. */
  merchantName?: string;
  /** Timestamp when the store was created. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const storeListItemSchema: Schema<StoreListItem> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    name: ['name', optional(string())],
    merchantName: ['merchant_name', optional(string())],
    createdOn: ['created_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
