/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { WebhookTrigger, webhookTriggerSchema } from './webhookTrigger.js';

/** Represents a webhook subscription. Webhooks send event notifications to a specified URL when triggered by payment events. */
export interface Webhook {
  /** Unique identifier for the webhook. */
  id?: string;
  /** ID of the store this webhook belongs to (null for merchant-level webhooks). */
  storeId?: string | null;
  /** ID of the merchant this webhook belongs to. */
  merchantId?: string | null;
  /** List of event types that trigger this webhook. */
  triggers?: WebhookTrigger[];
  /** The endpoint URL that receives webhook POST requests. */
  url?: string;
  /** Optional bearer token included in the `Authorization` header of webhook requests. Used to authenticate the webhook receiver. */
  authToken?: string | null;
  /** Whether this webhook is currently active and receiving events. */
  active?: boolean;
  /** Admin-only flag. Indicates this webhook is used for platform integration purposes. Not settable by merchants. */
  isIntegration?: boolean;
  /** Timestamp when the webhook was created. */
  createdOn?: string;
  /** Timestamp when the webhook was last updated. */
  updatedOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const webhookSchema: Schema<Webhook> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    storeId: ['store_id', optional(nullable(string()))],
    merchantId: ['merchant_id', optional(nullable(string()))],
    triggers: ['triggers', optional(array(webhookTriggerSchema))],
    url: ['url', optional(string())],
    authToken: ['auth_token', optional(nullable(string()))],
    active: ['active', optional(boolean())],
    isIntegration: ['is_integration', optional(boolean())],
    createdOn: ['created_on', optional(string())],
    updatedOn: ['updated_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
