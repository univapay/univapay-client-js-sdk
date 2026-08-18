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
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TransactionHistoryItem,
  transactionHistoryItemSchema,
} from './transactionHistoryItem.js';

/** Paginated list of transaction history rows. Unlike other list responses in this API, `total_hits` is only present on the first page (no `cursor` supplied) or the last page, and `next_cursor` is only present while `has_more` is `true`. */
export interface TransactionHistoryList {
  /** List of resources. */
  items?: TransactionHistoryItem[];
  /** Whether more results are available. */
  hasMore?: boolean;
  /** Total number of matching resources. Present on the first page (no `cursor` supplied) or the last page; absent on intermediate pages while `has_more` is `true`. */
  totalHits?: number;
  /** Cursor to pass as `cursor` to fetch the next page. Present only while `has_more` is `true`. */
  nextCursor?: string;
  additionalProperties?: Record<string, unknown>;
}

export const transactionHistoryListSchema: Schema<TransactionHistoryList> = lazy(
  () =>
    typedExpandoObject(
      {
        items: ['items', optional(array(transactionHistoryItemSchema))],
        hasMore: ['has_more', optional(boolean())],
        totalHits: ['total_hits', optional(number())],
        nextCursor: ['next_cursor', optional(string())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
