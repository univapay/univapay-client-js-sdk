/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Response Qr Merchant Data schema. */
export interface TokenResponseQrMerchantData {
  /** QR code payload for the consumer to scan. */
  qrImageUrl: string | null;
  /** The QR-MPM brand this code was generated for. */
  brand?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseQrMerchantDataSchema: Schema<TokenResponseQrMerchantData> = typedExpandoObject(
  {
    qrImageUrl: ['qr_image_url', nullable(string())],
    brand: ['brand', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
