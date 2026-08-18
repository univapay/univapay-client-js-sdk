/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Product-related EC checkout settings. */
export interface CheckoutEcProductsConfiguration {
  /** Whether EC product line items are enabled. */
  enabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutEcProductsConfigurationSchema: Schema<CheckoutEcProductsConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(boolean())] },
  'additionalProperties',
  optional(unknown())
);
