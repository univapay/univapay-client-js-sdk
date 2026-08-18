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

/** Online redirect/wallet payment feature toggle. */
export interface CheckoutOnlineConfiguration {
  /** Whether online redirect/wallet payments are enabled. */
  enabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutOnlineConfigurationSchema: Schema<CheckoutOnlineConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(boolean())] },
  'additionalProperties',
  optional(unknown())
);
