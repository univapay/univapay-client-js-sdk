
# Checkout Supported Brand

Feature support and capability flags for a single payment-type / brand combination the store can accept.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutSupportedBrand`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paymentType` | [`CheckoutPaymentType \| undefined`](../../doc/models/checkout-payment-type.md) | Optional | Payment type identifier used throughout the checkout configuration. |
| `brand` | `string \| undefined` | Optional | Brand identifier for `payment_type`. For `card` and `apple_pay`, one of the common `CardBrand` values (`visa`, `mastercard`, `american_express`, `maestro`, `discover`, `jcb`, `diners_club`, `private_label`, `unionpay`) or an `unmapped_<raw value>` fallback. For `qr_scan`, a QR-CPM brand (e.g. `pay_pay`, `we_chat`, `qq`, `line_pay`, `au_pay`, `alipay_china`). For `qr_merchant`, a QR-MPM brand (e.g. `rakuten_pay_merchant`, `alipay_merchant_qr`, `pay_pay_merchant`, `d_barai_mpm`, `we_chat_mpm`). For `online`, an online-redirect brand (e.g. `alipay_online`, `pay_pay_online`, `we_chat_online`, `d_barai_online`, `kakaopay`). For `konbini`, a convenience-store brand (e.g. `seven_eleven`, `family_mart`, `lawson`). For `paidy` and `bank_transfer`, the payment type's own identifier. The full brand catalogue is large and gateway-dependent — treat this as an open string, not a fixed set. |
| `cardBrand` | `string \| undefined` | Optional | Legacy alias of `brand`. Present only when `payment_type` is `card` or `apple_pay`. |
| `qrBrand` | `string \| undefined` | Optional | Legacy alias of `brand`. Present only when `payment_type` is `qr_merchant`. |
| `onlineBrand` | `string \| undefined` | Optional | Legacy alias of `brand`. Present only when `payment_type` is `online`. |
| `dynamicInfo` | `boolean \| undefined` | Optional | Whether the brand's payment-screen display information must be fetched separately. |
| `supportAuthCapture` | `boolean \| undefined` | Optional | Whether the brand supports separate authorization and capture. |
| `requiresFullName` | `boolean \| undefined` | Optional | Whether the brand requires the cardholder's full name. |
| `requiresCvv` | `boolean \| undefined` | Optional | Whether the brand requires a CVV. |
| `countriesAllowed` | `string[] \| null \| undefined` | Optional | ISO 3166-1 alpha-2 country codes allowed for this brand. `null` when unrestricted. |
| `supportedCurrencies` | `string[] \| null \| undefined` | Optional | ISO-4217 currency codes supported by this brand. `null` when unrestricted. |
| `cvvAuth` | `boolean \| undefined` | Optional | Whether this brand supports CVV-only authorization. |
| `installmentCapable` | `boolean \| undefined` | Optional | Whether this brand supports installment plans. |
| `mcpCapable` | `boolean \| undefined` | Optional | Whether this brand supports multi-currency pricing. |
| `mcpOnly` | `boolean \| undefined` | Optional | Whether this brand is only available through multi-currency pricing. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CheckoutPaymentType,
  CheckoutSupportedBrand,
} from 'univapay-client-sdk';

const checkoutSupportedBrand: CheckoutSupportedBrand = {
  paymentType: CheckoutPaymentType.Card,
  brand: 'visa',
  cardBrand: 'visa',
  qrBrand: 'alipay_merchant_qr',
  onlineBrand: 'alipay_online',
  dynamicInfo: false,
  supportAuthCapture: true,
  requiresFullName: false,
  requiresCvv: true,
  cvvAuth: false,
  installmentCapable: true,
  mcpCapable: false,
  mcpOnly: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

