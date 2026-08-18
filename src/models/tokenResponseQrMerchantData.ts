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
  /** QR code payload to be rendered by the consumer (content varies by brand — may be a URL or an opaque code). Some brands return an image URL; others (e.g. convenience-store QR brands) return an opaque numeric code with no URL structure. Populated asynchronously shortly after token/charge creation — `null` until then. */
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
