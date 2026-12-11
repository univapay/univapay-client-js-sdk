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
  CustomsDeclarationEvent,
  customsDeclarationEventSchema,
} from './customsDeclarationEvent.js';
import {
  CustomsDeclarationWebhookData,
  customsDeclarationWebhookDataSchema,
} from './customsDeclarationWebhookData.js';

/** Webhook envelope whose `data` payload is a CustomsDeclaration resource. */
export interface CustomsDeclarationWebhookCallback {
  /** Event type discriminator — always `customs_declaration_finished` for this callback. */
  event?: CustomsDeclarationEvent;
  /** Unique ID of this webhook delivery. */
  id?: string;
  /** Timestamp when the event was fired. */
  createdOn?: string;
  /** Customs declaration payload delivered in `customs_declaration_finished` webhooks. Platform-level deliveries may include `platform_id` and `updated_on`. */
  data?: CustomsDeclarationWebhookData;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookCallbackSchema: Schema<CustomsDeclarationWebhookCallback> = lazy(
  () =>
    typedExpandoObject(
      {
        event: ['event', optional(customsDeclarationEventSchema)],
        id: ['id', optional(string())],
        createdOn: ['created_on', optional(string())],
        data: ['data', optional(customsDeclarationWebhookDataSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
