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
import { Webhook, webhookSchema } from './webhook.js';

/** Paginated list of webhooks. */
export interface WebhookList {
  /** List of resources. */
  items?: Webhook[];
  /** Whether more results are available. */
  hasMore?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const webhookListSchema: Schema<WebhookList> = lazy(() =>
  typedExpandoObject(
    {
      items: ['items', optional(array(webhookSchema))],
      hasMore: ['has_more', optional(boolean())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
