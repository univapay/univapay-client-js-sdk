/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CustomsDeclarationWebhookCallback,
  customsDeclarationWebhookCallbackSchema,
} from '../../models/customsDeclarationWebhookCallback.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type CustomsEventParsingResult = CustomsDeclarationWebhookCallback;

const discriminatorMap = {
  'customs_declaration_finished': customsDeclarationWebhookCallbackSchema,
};

export const customsEventParsingResultSchema: Schema<CustomsEventParsingResult> = lazy(
  () =>
    oneOf([customsDeclarationWebhookCallbackSchema], discriminatorMap, 'event')
);

export namespace CustomsEventParsingResult {
  /**
   * Validation method to narrow down union type to CustomsDeclarationWebhookCallback type case.
   *
   * Fired when a customs declaration associated with a charge reaches a terminal state. The `data` field
   * contains the CustomsDeclaration resource returned by the backend formatter.
   */
  export function isCustomsDeclarationWebhookCallback(
    value: unknown
  ): value is CustomsDeclarationWebhookCallback {
    return isMappedValueValidForSchema(
      value,
      customsDeclarationWebhookCallbackSchema
    );
  }
}
