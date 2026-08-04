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

/** Online payment settings. */
export interface MerchantWebhookOnlineConfiguration {
  /** Enables online redirect and wallet payment flows. */
  enabled?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookOnlineConfigurationSchema: Schema<MerchantWebhookOnlineConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(nullable(boolean()))] },
  'additionalProperties',
  optional(unknown())
);
