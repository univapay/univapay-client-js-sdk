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

/** Request body for updating a webhook. All fields are optional. Omitted fields are left unchanged. */
export interface WebhookUpdateRequest {
  /** Replace the trigger list. Must be non-empty if provided. */
  triggers?: WebhookTrigger[];
  /** Update the webhook endpoint URL. */
  url?: string;
  /** Update or clear the auth token. Send `null` to remove. */
  authToken?: string | null;
  /** Enable or disable the webhook. */
  active?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const webhookUpdateRequestSchema: Schema<WebhookUpdateRequest> = typedExpandoObject(
  {
    triggers: ['triggers', optional(array(webhookTriggerSchema))],
    url: ['url', optional(string())],
    authToken: ['auth_token', optional(nullable(string()))],
    active: ['active', optional(boolean())],
  },
  'additionalProperties',
  optional(unknown())
);
