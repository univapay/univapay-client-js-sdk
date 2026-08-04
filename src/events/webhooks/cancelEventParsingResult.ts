/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CancelWebhookCallback,
  cancelWebhookCallbackSchema,
} from '../../models/cancelWebhookCallback.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type CancelEventParsingResult = CancelWebhookCallback;

const discriminatorMap = {
  'cancel_finished': cancelWebhookCallbackSchema,
};

export const cancelEventParsingResultSchema: Schema<CancelEventParsingResult> = lazy(
  () => oneOf([cancelWebhookCallbackSchema], discriminatorMap, 'event')
);

export namespace CancelEventParsingResult {
  /**
   * Validation method to narrow down union type to CancelWebhookCallback type case.
   *
   * Fired when a cancellation request reaches a terminal status (`successful`, `failed`, `error`). The
   * `data` field contains the full Cancel object.
   */
  export function isCancelWebhookCallback(
    value: unknown
  ): value is CancelWebhookCallback {
    return isMappedValueValidForSchema(value, cancelWebhookCallbackSchema);
  }
}
