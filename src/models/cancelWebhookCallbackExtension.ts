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
import { Cancel, cancelSchema } from './cancel.js';

/** Cancel-specific webhook payload extension. */
export interface CancelWebhookCallbackExtension {
  /** Represents a cancellation request for a charge. */
  data?: Cancel;
  additionalProperties?: Record<string, unknown>;
}

export const cancelWebhookCallbackExtensionSchema: Schema<CancelWebhookCallbackExtension> = lazy(
  () =>
    typedExpandoObject(
      { data: ['data', optional(cancelSchema)] },
      'additionalProperties',
      optional(unknown())
    )
);
