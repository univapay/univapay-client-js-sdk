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
import {
  TransactionToken,
  transactionTokenSchema,
} from './containers/transactionToken.js';
import { TokenEvent, tokenEventSchema } from './tokenEvent.js';

/** Webhook envelope for transaction token lifecycle events. Fired as `token_created` when a token is created, `token_updated` on metadata changes, `token_three_ds_updated` on 3-D Secure data changes, `token_cvv_auth_updated` on CVV authorization changes, `token_cvv_auth_check_updated` on CVV auth check changes, `token_replaced` when a token is replaced by a new one (e.g., after a card update), and `recurring_token_deleted` when a recurring token is deleted. The `data` field contains the full TransactionToken object at the time of the event. */
export interface TokenWebhookEvent {
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Event type discriminator — `token_created`, `token_updated`, `token_three_ds_updated`, `token_cvv_auth_updated`, `token_cvv_auth_check_updated`, `token_replaced`, or `recurring_token_deleted`. */
  event: TokenEvent;
  /** Stored transaction token resource. `payment_type` discriminates which variant applies — and therefore the concrete shape of `data` — per the mapping above. */
  data?: TransactionToken;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenWebhookEventSchema: Schema<TokenWebhookEvent> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      event: ['event', tokenEventSchema],
      data: ['data', optional(transactionTokenSchema)],
      createdOn: ['created_on', optional(string())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
