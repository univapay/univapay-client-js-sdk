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

/** Univapay-hosted subscription feature toggle. */
export interface CheckoutSubscriptionConfiguration {
  /** Whether Univapay-hosted subscriptions are enabled. */
  enabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutSubscriptionConfigurationSchema: Schema<CheckoutSubscriptionConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(boolean())] },
  'additionalProperties',
  optional(unknown())
);
