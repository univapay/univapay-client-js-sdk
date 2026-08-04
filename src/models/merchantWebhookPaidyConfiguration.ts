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

/** Paidy payment settings. */
export interface MerchantWebhookPaidyConfiguration {
  /** Enables Paidy payments. */
  enabled?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookPaidyConfigurationSchema: Schema<MerchantWebhookPaidyConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(nullable(boolean()))] },
  'additionalProperties',
  optional(unknown())
);
