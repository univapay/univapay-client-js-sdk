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
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Convenience-store payment settings. */
export interface MerchantWebhookConvenienceConfiguration {
  /** Enables convenience-store payments. */
  enabled?: boolean | null;
  /** ISO-8601 duration before convenience payment expiry. */
  expiration?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookConvenienceConfigurationSchema: Schema<MerchantWebhookConvenienceConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    expiration: ['expiration', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
