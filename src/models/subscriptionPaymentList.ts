/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  SubscriptionPayment,
  subscriptionPaymentSchema,
} from './subscriptionPayment.js';

/** Paginated list of subscription payments. */
export interface SubscriptionPaymentList {
  /** List of resources. */
  items?: SubscriptionPayment[];
  /** Whether more results are available. */
  hasMore?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionPaymentListSchema: Schema<SubscriptionPaymentList> = lazy(
  () =>
    typedExpandoObject(
      {
        items: ['items', optional(array(subscriptionPaymentSchema))],
        hasMore: ['has_more', optional(boolean())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
