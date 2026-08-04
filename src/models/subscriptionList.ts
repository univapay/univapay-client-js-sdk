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
  SubscriptionListItem,
  subscriptionListItemSchema,
} from './subscriptionListItem.js';

/** Paginated list of subscriptions. */
export interface SubscriptionList {
  /** List of resources. */
  items?: SubscriptionListItem[];
  /** Whether more results are available. */
  hasMore?: boolean;
  /** Total number of matching resources. */
  totalHits?: number;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionListSchema: Schema<SubscriptionList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(subscriptionListItemSchema))],
      hasMore: ['has_more', optional(boolean())],
      totalHits: ['total_hits', optional(number())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
