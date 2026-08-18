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
  CheckoutEcEmailConfiguration,
  checkoutEcEmailConfigurationSchema,
} from './checkoutEcEmailConfiguration.js';
import {
  CheckoutEcProductsConfiguration,
  checkoutEcProductsConfigurationSchema,
} from './checkoutEcProductsConfiguration.js';

/** EC checkout feature toggles for hosted email receipts and product line items. */
export interface CheckoutEcConfiguration {
  /** Email-related EC checkout settings. */
  ecEmail?: CheckoutEcEmailConfiguration;
  /** Product-related EC checkout settings. */
  ecProducts?: CheckoutEcProductsConfiguration;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutEcConfigurationSchema: Schema<CheckoutEcConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        ecEmail: ['ec_email', optional(checkoutEcEmailConfigurationSchema)],
        ecProducts: [
          'ec_products',
          optional(checkoutEcProductsConfigurationSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
