/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  lazy,
  number,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { StoreListItem, storeListItemSchema } from './storeListItem.js';

/** Paginated store search result. */
export interface StoreList {
  /** Store rows matching the current filter set. */
  items?: StoreListItem[];
  /** Whether another page is available. */
  hasMore?: boolean;
  /** Total number of matching stores when available. */
  totalHits?: number;
  additionalProperties?: Record<string, unknown>;
}

export const storeListSchema: Schema<StoreList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(storeListItemSchema))],
      hasMore: ['has_more', optional(boolean())],
      totalHits: ['total_hits', optional(number())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
