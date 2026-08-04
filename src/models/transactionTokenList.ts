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
import {
  TransactionTokenListItem,
  transactionTokenListItemSchema,
} from './transactionTokenListItem.js';

/** Paginated list of transaction tokens. */
export interface TransactionTokenList {
  /** List of resources. */
  items?: TransactionTokenListItem[];
  /** Whether more results are available. */
  hasMore?: boolean;
  /** Total number of matching resources. */
  totalHits?: number;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenListSchema: Schema<TransactionTokenList> = lazy(
  () =>
    typedExpandoObject(
      {
        items: ['items', optional(array(transactionTokenListItemSchema))],
        hasMore: ['has_more', optional(boolean())],
        totalHits: ['total_hits', optional(number())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
