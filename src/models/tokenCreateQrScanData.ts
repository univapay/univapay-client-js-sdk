/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Create Qr Scan Data schema. */
export interface TokenCreateQrScanData {
  /** The QR/barcode payload scanned from the customer's payment app (Customer-Presented Mode). Only valid when `type` is `one_time` — the server rejects `subscription`/`recurring` token types for this payment type. */
  scannedQr: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreateQrScanDataSchema: Schema<TokenCreateQrScanData> = typedExpandoObject(
  { scannedQr: ['scanned_qr', string()] },
  'additionalProperties',
  optional(unknown())
);
