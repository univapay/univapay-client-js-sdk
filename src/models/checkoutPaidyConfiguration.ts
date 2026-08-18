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

/** Paidy payment feature toggle. */
export interface CheckoutPaidyConfiguration {
  /** Whether Paidy payments are enabled. */
  enabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutPaidyConfigurationSchema: Schema<CheckoutPaidyConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(boolean())] },
  'additionalProperties',
  optional(unknown())
);
