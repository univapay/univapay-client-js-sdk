/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { Cancel, cancelSchema } from './cancel.js';
import { CancelEvent, cancelEventSchema } from './cancelEvent.js';

/** Webhook envelope whose `data` payload is a Cancel resource. */
export interface CancelWebhookCallback {
  /** Event type discriminator — always `cancel_finished` for this callback. */
  event?: CancelEvent;
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  /** Represents a cancellation request for a charge. */
  data?: Cancel;
  additionalProperties?: Record<string, unknown>;
}

export const cancelWebhookCallbackSchema: Schema<CancelWebhookCallback> = lazy(
  () =>
    typedExpandoObject(
      {
        event: ['event', optional(cancelEventSchema)],
        id: ['id', optional(string())],
        createdOn: ['created_on', optional(string())],
        data: ['data', optional(cancelSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
