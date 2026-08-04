/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { WebhookTrigger, webhookTriggerSchema } from './webhookTrigger.js';

/** Request body to create a new store-level webhook subscription. */
export interface WebhookCreateRequest {
  /** List of event types that trigger this webhook. Must be non-empty and contain only events valid for the store level. */
  triggers: WebhookTrigger[];
  /** The URL to POST webhook payloads to. */
  url: string;
  /** Optional bearer token sent in the `Authorization` header of webhook requests. */
  authToken?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const webhookCreateRequestSchema: Schema<WebhookCreateRequest> = typedExpandoObject(
  {
    triggers: ['triggers', array(webhookTriggerSchema)],
    url: ['url', string()],
    authToken: ['auth_token', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
