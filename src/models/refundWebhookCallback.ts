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
import { Refund, refundSchema } from './refund.js';
import { RefundEvent, refundEventSchema } from './refundEvent.js';

/** Webhook envelope whose `data` payload is a Refund resource. */
export interface RefundWebhookCallback {
  /** Event type discriminator — always `refund_finished` for this callback. */
  event?: RefundEvent;
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  /** Represents a refund issued against a charge. */
  data?: Refund;
  additionalProperties?: Record<string, unknown>;
}

export const refundWebhookCallbackSchema: Schema<RefundWebhookCallback> = lazy(
  () =>
    typedExpandoObject(
      {
        event: ['event', optional(refundEventSchema)],
        id: ['id', optional(string())],
        createdOn: ['created_on', optional(string())],
        data: ['data', optional(refundSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
