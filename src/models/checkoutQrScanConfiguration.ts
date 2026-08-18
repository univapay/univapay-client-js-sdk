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

/** QR-scan (CPM) payment settings applied to checkout. */
export interface CheckoutQrScanConfiguration {
  /** Whether QR-scan payments are enabled. */
  enabled?: boolean;
  /** QR-scan gateways disabled for the merchant. Common values include `alipay`, `alipay_plus`, `pay_pay`, `we_chat`, `univapay`, and `test`. `null` when no gateway is forbidden. */
  forbiddenQrScanGateways?: string[] | null;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutQrScanConfigurationSchema: Schema<CheckoutQrScanConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(boolean())],
    forbiddenQrScanGateways: [
      'forbidden_qr_scan_gateways',
      optional(nullable(array(string()))),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
