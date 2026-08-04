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
  MerchantWebhookCheckoutToggle,
  merchantWebhookCheckoutToggleSchema,
} from './merchantWebhookCheckoutToggle.js';

/** Checkout field collection settings. */
export interface MerchantWebhookCheckoutConfiguration {
  /** Checkout feature toggle. */
  ecEmail?: MerchantWebhookCheckoutToggle;
  /** Checkout feature toggle. */
  ecProducts?: MerchantWebhookCheckoutToggle;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookCheckoutConfigurationSchema: Schema<MerchantWebhookCheckoutConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        ecEmail: ['ec_email', optional(merchantWebhookCheckoutToggleSchema)],
        ecProducts: [
          'ec_products',
          optional(merchantWebhookCheckoutToggleSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
