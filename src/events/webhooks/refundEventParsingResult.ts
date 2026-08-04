/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  RefundWebhookCallback,
  refundWebhookCallbackSchema,
} from '../../models/refundWebhookCallback.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type RefundEventParsingResult = RefundWebhookCallback;

const discriminatorMap = {
  'refund_finished': refundWebhookCallbackSchema,
};

export const refundEventParsingResultSchema: Schema<RefundEventParsingResult> = lazy(
  () => oneOf([refundWebhookCallbackSchema], discriminatorMap, 'event')
);

export namespace RefundEventParsingResult {
  /**
   * Validation method to narrow down union type to RefundWebhookCallback type case.
   *
   * Fired when a refund reaches a terminal status (`successful`, `failed`, `error`). The `data` field
   * contains the full Refund object.
   */
  export function isRefundWebhookCallback(
    value: unknown
  ): value is RefundWebhookCallback {
    return isMappedValueValidForSchema(value, refundWebhookCallbackSchema);
  }
}
