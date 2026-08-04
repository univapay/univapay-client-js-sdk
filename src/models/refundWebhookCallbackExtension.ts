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
import { Refund, refundSchema } from './refund.js';

/** Refund-specific webhook payload extension. */
export interface RefundWebhookCallbackExtension {
  /** Represents a refund issued against a charge. */
  data?: Refund;
  additionalProperties?: Record<string, unknown>;
}

export const refundWebhookCallbackExtensionSchema: Schema<RefundWebhookCallbackExtension> = lazy(
  () =>
    typedExpandoObject(
      { data: ['data', optional(refundSchema)] },
      'additionalProperties',
      optional(unknown())
    )
);
