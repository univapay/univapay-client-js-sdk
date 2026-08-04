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

/** QR merchant payment settings. */
export interface MerchantWebhookQrMerchantConfiguration {
  /** Enables QR merchant payment flows. */
  enabled?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookQrMerchantConfigurationSchema: Schema<MerchantWebhookQrMerchantConfiguration> = typedExpandoObject(
  { enabled: ['enabled', optional(nullable(boolean()))] },
  'additionalProperties',
  optional(unknown())
);
