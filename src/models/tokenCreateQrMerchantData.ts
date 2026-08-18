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

/** Token Create Qr Merchant Data schema. */
export interface TokenCreateQrMerchantData {
  /** The QR-MPM brand to generate a merchant-presented-mode code for. Validated strictly server-side against a supported brand list. Common values include `rakuten_pay_merchant`, `alipay_merchant_qr`, `pay_pay_merchant`, `d_barai_mpm`, `we_chat_mpm`. Treat this as an open value set — the server may add brands over time. */
  brand: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreateQrMerchantDataSchema: Schema<TokenCreateQrMerchantData> = typedExpandoObject(
  { brand: ['brand', string()] },
  'additionalProperties',
  optional(unknown())
);
