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

/** Email-related EC checkout settings. */
export interface CheckoutEcEmailConfiguration {
  /** Whether EC email receipts are enabled. */
  enabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutEcEmailConfigurationSchema: Schema<CheckoutEcEmailConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(boolean())] },
  'additionalProperties',
  optional(unknown())
);
