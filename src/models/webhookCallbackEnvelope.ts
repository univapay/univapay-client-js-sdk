/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { WebhookTrigger, webhookTriggerSchema } from './webhookTrigger.js';

/** Common wrapper POSTed to your webhook URL for every event. The `data` field contains the domain object relevant to the event type. */
export interface WebhookCallbackEnvelope {
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Event type that triggers a webhook notification. */
  event: WebhookTrigger;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const webhookCallbackEnvelopeSchema: Schema<WebhookCallbackEnvelope> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    event: ['event', webhookTriggerSchema],
    createdOn: ['created_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
