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
import { Charge, chargeSchema } from './charge.js';

/** Paginated list of charges. */
export interface ChargeList {
  /** List of resources. */
  items?: Charge[];
  /** Whether more results are available. */
  hasMore?: boolean;
  /** Total number of matching resources. */
  totalHits?: number;
  additionalProperties?: Record<string, unknown>;
}

export const chargeListSchema: Schema<ChargeList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(chargeSchema))],
      hasMore: ['has_more', optional(boolean())],
      totalHits: ['total_hits', optional(number())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
