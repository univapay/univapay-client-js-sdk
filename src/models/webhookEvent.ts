/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { WebhookTrigger, webhookTriggerSchema } from './webhookTrigger.js';

/** Represents a single delivery attempt of a webhook event, including the payload sent and the delivery outcome. */
export interface WebhookEvent {
  /** Unique identifier for the webhook event. */
  id?: string;
  /** ID of the parent webhook. */
  webhookId?: string;
  /** Event type that triggers a webhook notification. */
  event?: WebhookTrigger;
  /** Domain object payload for webhook deliveries. The actual structure depends on the event type — see each webhook callback schema for the specific payload shape. */
  data?: unknown;
  /** Whether the webhook delivery was acknowledged (HTTP 2xx). */
  successful?: boolean;
  /** Timestamp when the webhook was dispatched. */
  firedOn?: string;
  /** Error message if delivery failed. */
  errorMessage?: string | null;
  /** Timestamp when the event was created. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const webhookEventSchema: Schema<WebhookEvent> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    webhookId: ['webhook_id', optional(string())],
    event: ['event', optional(webhookTriggerSchema)],
    data: ['data', optional(unknown())],
    successful: ['successful', optional(boolean())],
    firedOn: ['fired_on', optional(string())],
    errorMessage: ['error_message', optional(nullable(string()))],
    createdOn: ['created_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
