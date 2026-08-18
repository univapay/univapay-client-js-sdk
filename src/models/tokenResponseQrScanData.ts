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

/** Token Response Qr Scan Data schema. */
export interface TokenResponseQrScanData {
  /** QR-CPM brand detected from the scanned code (e.g. `pay_pay`, `we_chat`, `qq`, `line_pay`, `au_pay`, `alipay_china`). This is an open value set — new brands may appear without notice. Returned as `null` when the scanned code could not be parsed into a known brand. */
  brand: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseQrScanDataSchema: Schema<TokenResponseQrScanData> = typedExpandoObject(
  { brand: ['brand', nullable(string())] },
  'additionalProperties',
  optional(unknown())
);
