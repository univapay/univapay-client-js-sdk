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

/** Nested customs-processing error entry returned in `others`. */
export interface CustomsDeclarationWebhookOtherError {
  /** Backend other-error type. */
  type?: string;
  /** Gateway credentials involved in the error when applicable. */
  credentialsId?: string | null;
  /** Additional reason values for `not_selected_reasons`. */
  message?: string[] | null;
  /** Related item name for `related_item`. */
  itemName?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookOtherErrorSchema: Schema<CustomsDeclarationWebhookOtherError> = typedExpandoObject(
  {
    type: ['type', optional(string())],
    credentialsId: ['credentials_id', optional(nullable(string()))],
    message: ['message', optional(nullable(array(string())))],
    itemName: ['item_name', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
