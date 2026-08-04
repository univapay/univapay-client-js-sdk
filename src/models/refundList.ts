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
import { Refund, refundSchema } from './refund.js';

/** Paginated list of refunds. */
export interface RefundList {
  /** List of resources. */
  items?: Refund[];
  /** Whether more results are available. */
  hasMore?: boolean;
  /** Total number of matching resources. */
  totalHits?: number;
  additionalProperties?: Record<string, unknown>;
}

export const refundListSchema: Schema<RefundList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(refundSchema))],
      hasMore: ['has_more', optional(boolean())],
      totalHits: ['total_hits', optional(number())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
