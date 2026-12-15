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
import {
  CheckoutPaymentType,
  checkoutPaymentTypeSchema,
} from './checkoutPaymentType.js';

/** Feature support and capability flags for a single payment-type / brand combination the store can accept. */
export interface CheckoutSupportedBrand {
  /** Payment type identifier used throughout the checkout configuration. */
  paymentType?: CheckoutPaymentType;
  /** Brand identifier for `payment_type`. For `card` and `apple_pay`, one of the common `CardBrand` values (`visa`, `mastercard`, `american_express`, `maestro`, `discover`, `jcb`, `diners_club`, `private_label`, `unionpay`) or an `unmapped_<raw value>` fallback. For `qr_scan`, a QR-CPM brand (e.g. `pay_pay`, `we_chat`, `qq`, `line_pay`, `au_pay`, `alipay_china`). For `qr_merchant`, a QR-MPM brand (e.g. `rakuten_pay_merchant`, `alipay_merchant_qr`, `pay_pay_merchant`, `d_barai_mpm`, `we_chat_mpm`). For `online`, an online-redirect brand (e.g. `alipay_online`, `pay_pay_online`, `we_chat_online`, `d_barai_online`, `kakaopay`). For `konbini`, a convenience-store brand (e.g. `seven_eleven`, `family_mart`, `lawson`). For `paidy` and `bank_transfer`, the payment type's own identifier. The full brand catalogue is large and gateway-dependent — treat this as an open string, not a fixed set. */
  brand?: string;
  /** Legacy alias of `brand`. Present only when `payment_type` is `card` or `apple_pay`. */
  cardBrand?: string;
  /** Legacy alias of `brand`. Present only when `payment_type` is `qr_merchant`. */
  qrBrand?: string;
  /** Legacy alias of `brand`. Present only when `payment_type` is `online`. */
  onlineBrand?: string;
  /** Whether the brand's payment-screen display information must be fetched separately. */
  dynamicInfo?: boolean;
  /** Whether the brand supports separate authorization and capture. */
  supportAuthCapture?: boolean;
  /** Whether the brand requires the cardholder's full name. */
  requiresFullName?: boolean;
  /** Whether the brand requires a CVV. */
  requiresCvv?: boolean;
  /** ISO 3166-1 alpha-2 country codes allowed for this brand. `null` when unrestricted. */
  countriesAllowed?: string[] | null;
  /** ISO-4217 currency codes supported by this brand. `null` when unrestricted. */
  supportedCurrencies?: string[] | null;
  /** Whether this brand supports CVV-only authorization. */
  cvvAuth?: boolean;
  /** Whether this brand supports installment plans. */
  installmentCapable?: boolean;
  /** Whether this brand supports multi-currency pricing. */
  mcpCapable?: boolean;
  /** Whether this brand is only available through multi-currency pricing. */
  mcpOnly?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutSupportedBrandSchema: Schema<CheckoutSupportedBrand> = typedExpandoObject(
  {
    paymentType: ['payment_type', optional(checkoutPaymentTypeSchema)],
    brand: ['brand', optional(string())],
    cardBrand: ['card_brand', optional(string())],
    qrBrand: ['qr_brand', optional(string())],
    onlineBrand: ['online_brand', optional(string())],
    dynamicInfo: ['dynamic_info', optional(boolean())],
    supportAuthCapture: ['support_auth_capture', optional(boolean())],
    requiresFullName: ['requires_full_name', optional(boolean())],
    requiresCvv: ['requires_cvv', optional(boolean())],
    countriesAllowed: [
      'countries_allowed',
      optional(nullable(array(string()))),
    ],
    supportedCurrencies: [
      'supported_currencies',
      optional(nullable(array(string()))),
    ],
    cvvAuth: ['cvv_auth', optional(boolean())],
    installmentCapable: ['installment_capable', optional(boolean())],
    mcpCapable: ['mcp_capable', optional(boolean())],
    mcpOnly: ['mcp_only', optional(boolean())],
  },
  'additionalProperties',
  optional(unknown())
);
