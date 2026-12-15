
# Checkout Info

Merchant/store checkout configuration: enabled payment methods and their limits, installment/subscription plan settings, convenience-store and bank-transfer settings, widget theme, and per-brand feature support. Returned in full on every call — there is no partial-update or list variant.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutInfo`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `mode` | [`CheckoutMode \| undefined`](../../doc/models/checkout-mode.md) | Optional | Store processing mode reflected in the checkout configuration: `live` and `test` reflect the credential used to authenticate, while `live_test` is reserved for privileged callers testing against live-mode data. |
| `recurringTokenPrivilege` | [`CheckoutRecurringTokenPrivilege \| undefined`](../../doc/models/checkout-recurring-token-privilege.md) | Optional | Level of recurring-charge privilege granted to transaction tokens created under this store: `none` disallows recurring use, `bounded` allows a recurring token to be charged once per period (the token's `usage_limit`), and `infinite` allows unlimited recurring charges. |
| `name` | `string \| undefined` | Optional | Store display name. |
| `cardConfiguration` | [`CheckoutCardConfiguration \| undefined`](../../doc/models/checkout-card-configuration.md) | Optional | Card payment settings applied to checkout. |
| `subscriptionConfiguration` | [`CheckoutSubscriptionConfiguration \| undefined`](../../doc/models/checkout-subscription-configuration.md) | Optional | Univapay-hosted subscription feature toggle. |
| `installmentsConfiguration` | [`CheckoutInstallmentsConfiguration \| undefined`](../../doc/models/checkout-installments-configuration.md) | Optional | Installment plan configuration applied to checkout. |
| `subscriptionPlanConfiguration` | [`CheckoutSubscriptionPlanConfiguration \| undefined`](../../doc/models/checkout-subscription-plan-configuration.md) | Optional | Univapay-side subscription plan configuration applied to checkout. |
| `checkoutConfiguration` | [`CheckoutEcConfiguration \| undefined`](../../doc/models/checkout-ec-configuration.md) | Optional | EC checkout feature toggles for hosted email receipts and product line items. |
| `qrScanConfiguration` | [`CheckoutQrScanConfiguration \| undefined`](../../doc/models/checkout-qr-scan-configuration.md) | Optional | QR-scan (CPM) payment settings applied to checkout. |
| `convenienceConfiguration` | [`CheckoutConvenienceConfiguration \| undefined`](../../doc/models/checkout-convenience-configuration.md) | Optional | Convenience-store (konbini) payment settings applied to checkout. |
| `paidyConfiguration` | [`CheckoutPaidyConfiguration \| undefined`](../../doc/models/checkout-paidy-configuration.md) | Optional | Paidy payment feature toggle. |
| `paidyPublicKey` | `string \| null \| undefined` | Optional | Public key used to initialize the Paidy widget. `null` when Paidy is not configured for this store. |
| `logoImage` | `string \| null \| undefined` | Optional | URL of the store's checkout logo image. `null` when no logo is configured. Note: this response field is `logo_image`, but the corresponding store-configuration update field is `logo_url` — the two names do not round-trip automatically. |
| `theme` | [`CheckoutTheme \| undefined`](../../doc/models/checkout-theme.md) | Optional | Widget theme applied to checkout. |
| `recurringCardChargeCvvConfirmation` | [`RecurringCvvConfirmation \| undefined`](../../doc/models/recurring-cvv-confirmation.md) | Optional | CVV re-confirmation policy applied to recurring card charges (subscriptions and tokens with recurring privilege). |
| `onlineConfiguration` | [`CheckoutOnlineConfiguration \| undefined`](../../doc/models/checkout-online-configuration.md) | Optional | Online redirect/wallet payment feature toggle. |
| `bankTransferConfiguration` | [`CheckoutBankTransferConfiguration \| undefined`](../../doc/models/checkout-bank-transfer-configuration.md) | Optional | Bank transfer (振込) payment settings applied to checkout. |
| `supportedBrands` | [`CheckoutSupportedBrand[] \| undefined`](../../doc/models/checkout-supported-brand.md) | Optional | Feature support and capability flags for every payment-type / brand combination the store can accept. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CheckoutInfo,
  CheckoutMode,
  CheckoutPaymentType,
  CheckoutRecurringTokenPrivilege,
} from 'univapay-client-sdk';

const checkoutInfo: CheckoutInfo = {
  mode: CheckoutMode.Test,
  recurringTokenPrivilege: CheckoutRecurringTokenPrivilege.None,
  name: 'Test store',
  cardConfiguration: {
    enabled: false,
    debitEnabled: false,
    prepaidEnabled: false,
    debitAuthorizationEnabled: false,
    prepaidAuthorizationEnabled: false,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  subscriptionConfiguration: {
    enabled: false,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  supportedBrands: [
    {
      paymentType: CheckoutPaymentType.Card,
      brand: 'visa',
      cardBrand: 'visa',
      qrBrand: 'qr_brand4',
      onlineBrand: 'online_brand2',
      dynamicInfo: false,
      supportAuthCapture: true,
      requiresFullName: false,
      requiresCvv: true,
      countriesAllowed: null,
      supportedCurrencies: null,
      cvvAuth: false,
      installmentCapable: true,
      mcpCapable: false,
      mcpOnly: false,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      paymentType: CheckoutPaymentType.QrMerchant,
      brand: 'alipay_merchant_qr',
      cardBrand: 'card_brand4',
      qrBrand: 'alipay_merchant_qr',
      onlineBrand: 'online_brand2',
      dynamicInfo: false,
      supportAuthCapture: false,
      requiresFullName: false,
      requiresCvv: false,
      countriesAllowed: null,
      supportedCurrencies: null,
      cvvAuth: false,
      installmentCapable: false,
      mcpCapable: false,
      mcpOnly: false,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

