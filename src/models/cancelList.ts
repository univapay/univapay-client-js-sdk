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
import { Cancel, cancelSchema } from './cancel.js';

/** Paginated list of cancels. */
export interface CancelList {
  /** List of resources. */
  items?: Cancel[];
  /** Whether more results are available. */
  hasMore?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const cancelListSchema: Schema<CancelList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(cancelSchema))],
      hasMore: ['has_more', optional(boolean())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
