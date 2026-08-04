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
import { WebhookEvent, webhookEventSchema } from './webhookEvent.js';

/** Paginated list of webhook events. */
export interface WebhookEventList {
  /** List of resources. */
  items?: WebhookEvent[];
  /** Whether more results are available. */
  hasMore?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const webhookEventListSchema: Schema<WebhookEventList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(webhookEventSchema))],
      hasMore: ['has_more', optional(boolean())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
