/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Checkout feature toggle. */
export interface MerchantWebhookCheckoutToggle {
  /** Enables this checkout field in hosted payment flows. */
  enabled?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookCheckoutToggleSchema: Schema<MerchantWebhookCheckoutToggle> = typedExpandoObject(
  { enabled: ['enabled', optional(nullable(boolean()))] },
  'additionalProperties',
  optional(unknown())
);
