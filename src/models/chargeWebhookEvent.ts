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
import { Charge, chargeSchema } from './charge.js';
import { ChargeEvent, chargeEventSchema } from './chargeEvent.js';

/** Webhook envelope for charge lifecycle events. Fired as `charge_updated` whenever a charge transitions to a new status (e.g., `pending` → `awaiting`), and as `charge_finished` when a charge reaches a terminal status (`successful`, `failed`, `error`). The `data` field contains the full Charge object at the time of the event. */
export interface ChargeWebhookEvent {
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Event type discriminator — `charge_updated` or `charge_finished`. */
  event: ChargeEvent;
  /** Charge resource returned by the payments API. */
  data?: Charge;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeWebhookEventSchema: Schema<ChargeWebhookEvent> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      event: ['event', chargeEventSchema],
      data: ['data', optional(chargeSchema)],
      createdOn: ['created_on', optional(string())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
