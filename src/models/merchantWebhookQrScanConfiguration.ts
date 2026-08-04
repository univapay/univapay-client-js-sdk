/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** QR scan payment settings. */
export interface MerchantWebhookQrScanConfiguration {
  /** Enables QR scan payments. */
  enabled?: boolean | null;
  /** QR scan gateways disabled for the merchant. */
  forbiddenQrScanGateways?: string[] | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookQrScanConfigurationSchema: Schema<MerchantWebhookQrScanConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    forbiddenQrScanGateways: [
      'forbidden_qr_scan_gateways',
      optional(nullable(array(string()))),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
