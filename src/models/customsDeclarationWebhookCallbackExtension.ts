/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CustomsDeclarationWebhookData,
  customsDeclarationWebhookDataSchema,
} from './customsDeclarationWebhookData.js';

/** Customs-declaration-specific webhook payload extension. */
export interface CustomsDeclarationWebhookCallbackExtension {
  /** Customs declaration payload delivered in `customs_declaration_finished` webhooks. Platform-level deliveries may include `platform_id` and `updated_on`. */
  data?: CustomsDeclarationWebhookData;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookCallbackExtensionSchema: Schema<CustomsDeclarationWebhookCallbackExtension> = lazy(
  () =>
    typedExpandoObject(
      { data: ['data', optional(customsDeclarationWebhookDataSchema)] },
      'additionalProperties',
      optional(unknown())
    )
);
