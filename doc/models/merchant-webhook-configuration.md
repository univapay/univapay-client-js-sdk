
# Merchant Webhook Configuration

Merchant configuration object serialized by gyron-payments-api.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `percentFee` | `number \| null \| undefined` | Optional | Default percent fee applied when no card-brand override exists. |
| `flatFees` | [`MerchantWebhookMoneyAmount[] \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Flat fee overrides by currency. |
| `logoUrl` | `string \| null \| undefined` | Optional | Merchant logo URL. |
| `country` | `string \| null \| undefined` | Optional | Merchant country code. |
| `language` | `string \| null \| undefined` | Optional | Merchant default language. |
| `displayTimeZone` | `string \| null \| undefined` | Optional | Merchant display time zone. |
| `minTransferPayout` | [`MerchantWebhookMoneyAmount \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Monetary amount object serialized by backend config models. |
| `minimumChargeAmounts` | [`MerchantWebhookMoneyAmount[] \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Minimum allowed charge amounts by currency. |
| `maximumChargeAmounts` | [`MerchantWebhookMoneyAmount[] \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Maximum allowed charge amounts by currency. |
| `transferSchedule` | [`MerchantWebhookTransferScheduleConfiguration \| undefined`](../../doc/models/merchant-webhook-transfer-schedule-configuration.md) | Optional | Transfer schedule configuration inherited by the merchant. |
| `userTransactionsConfiguration` | [`MerchantWebhookUserTransactionsConfiguration \| undefined`](../../doc/models/merchant-webhook-user-transactions-configuration.md) | Optional | Merchant transaction notification settings. |
| `recurringTokenConfiguration` | [`MerchantWebhookRecurringTokenConfiguration \| undefined`](../../doc/models/merchant-webhook-recurring-token-configuration.md) | Optional | Recurring token configuration inherited by the merchant. |
| `securityConfiguration` | [`MerchantWebhookSecurityConfiguration \| undefined`](../../doc/models/merchant-webhook-security-configuration.md) | Optional | Merchant-level fraud and refund safety settings. |
| `checkoutConfiguration` | [`MerchantWebhookCheckoutConfiguration \| undefined`](../../doc/models/merchant-webhook-checkout-configuration.md) | Optional | Checkout field collection settings. |
| `installmentsConfiguration` | [`MerchantWebhookInstallmentPlanConfiguration \| undefined`](../../doc/models/merchant-webhook-installment-plan-configuration.md) | Optional | Installment plan configuration. |
| `subscriptionPlanConfiguration` | [`MerchantWebhookSubscriptionPlanConfiguration \| undefined`](../../doc/models/merchant-webhook-subscription-plan-configuration.md) | Optional | Subscription plan configuration. |
| `cardBrandPercentFees` | [`MerchantWebhookCardBrandPercentFees \| undefined`](../../doc/models/merchant-webhook-card-brand-percent-fees.md) | Optional | Per-card-brand percent fee overrides. |
| `subscriptionConfiguration` | [`MerchantWebhookSubscriptionConfiguration \| undefined`](../../doc/models/merchant-webhook-subscription-configuration.md) | Optional | Subscription feature configuration. |
| `customerManagementConfiguration` | [`MerchantWebhookCustomerManagementConfiguration \| undefined`](../../doc/models/merchant-webhook-customer-management-configuration.md) | Optional | Customer-management defaults. |
| `descriptorProvidedConfiguration` | `boolean \| null \| undefined` | Optional | Whether statement descriptors can be provided by merchants. |
| `cardConfiguration` | [`MerchantWebhookCardConfiguration \| undefined`](../../doc/models/merchant-webhook-card-configuration.md) | Optional | Card payment settings. |
| `qrScanConfiguration` | [`MerchantWebhookQrScanConfiguration \| undefined`](../../doc/models/merchant-webhook-qr-scan-configuration.md) | Optional | QR scan payment settings. |
| `convenienceConfiguration` | [`MerchantWebhookConvenienceConfiguration \| undefined`](../../doc/models/merchant-webhook-convenience-configuration.md) | Optional | Convenience-store payment settings. |
| `paidyConfiguration` | [`MerchantWebhookPaidyConfiguration \| undefined`](../../doc/models/merchant-webhook-paidy-configuration.md) | Optional | Paidy payment settings. |
| `qrMerchantConfiguration` | [`MerchantWebhookQrMerchantConfiguration \| undefined`](../../doc/models/merchant-webhook-qr-merchant-configuration.md) | Optional | QR merchant payment settings. |
| `onlineConfiguration` | [`MerchantWebhookOnlineConfiguration \| undefined`](../../doc/models/merchant-webhook-online-configuration.md) | Optional | Online payment settings. |
| `bankTransferConfiguration` | [`MerchantWebhookBankTransferConfiguration \| undefined`](../../doc/models/merchant-webhook-bank-transfer-configuration.md) | Optional | Bank transfer payment settings. |
| `platformCredentialsEnabled` | `boolean \| null \| undefined` | Optional | Whether platform credentials are enabled. |
| `taggedPlatformCredentialsEnabled` | `boolean \| null \| undefined` | Optional | Whether tagged platform credentials are enabled. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookConfiguration } from 'univapay-client-sdk';

const merchantWebhookConfiguration: MerchantWebhookConfiguration = {
  percentFee: 3.6,
  flatFees: [
    {
      amount: 100,
      currency: 'JPY',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  logoUrl: 'logo_url4',
  country: 'JP',
  language: 'ja',
  displayTimeZone: 'Asia/Tokyo',
  minTransferPayout: {
    amount: 5000,
    currency: 'JPY',
  },
  minimumChargeAmounts: [
    {
      amount: 100,
      currency: 'JPY',
    }
  ],
  maximumChargeAmounts: [
    {
      amount: 100000,
      currency: 'JPY',
    }
  ],
  transferSchedule: {
    waitPeriod: 'P7D',
    period: 'weekly',
    fullPeriodRequired: false,
    weeklyClosingDay: 'sunday',
    weeklyPayoutDay: 'friday',
  },
  userTransactionsConfiguration: {
    enabled: true,
    notifyCustomer: true,
    notifyOnWebhookFailure: true,
    notifyOnWebhookDisabled: true,
    notifyOnSubscriptions: true,
  },
  recurringTokenConfiguration: {
    recurringType: 'infinite',
    chargeWaitPeriod: 'P7D',
    cardChargeCvvConfirmation: {
      enabled: false,
    },
  },
  securityConfiguration: {
    cardChargeCooldown: 'PT5M',
    subscriptionCooldown: 'PT10M',
    restrictIpAfterFailedCharge: {
      enabled: true,
      count: 5,
      cooldown: 'PT1H',
    },
    refundPercentLimit: 100,
    confirmationRequired: false,
    minRefundThreshold: 100,
    limitRefundBySales: {
      enabled: true,
      period: 'monthly',
      rollingWindow: true,
    },
  },
  checkoutConfiguration: {
    ecEmail: {
      enabled: true,
    },
    ecProducts: {
      enabled: true,
    },
  },
  installmentsConfiguration: {
    enabled: true,
    cardProcessor: {
      revolving: true,
      fixedCycle: true,
    },
    supportedPaymentTypes: [
      'card'
    ],
    minChargeAmount: {
      amount: 3000,
      currency: 'JPY',
    },
    maxPayoutPeriod: 'P12M',
    onlyWithProcessor: true,
  },
  subscriptionPlanConfiguration: {
    enabled: true,
    fixedCycle: true,
    fixedCycleAmount: true,
    supportedPaymentTypes: [
      'card'
    ],
    minChargeAmount: {
      amount: 3000,
      currency: 'JPY',
    },
    maxPayoutPeriod: 'P12M',
  },
  cardBrandPercentFees: {
    visa: 3.6,
    mastercard: 3.6,
    jcb: 3.8,
  },
  subscriptionConfiguration: {
    enabled: true,
    failedChargesToCancel: 3,
    suspendOnCancel: true,
    allowMerchantAmountPatch: false,
    allowMerchantDueDatePatch: false,
  },
  customerManagementConfiguration: {
    enabled: true,
    defaultRoles: [
      'end_user'
    ],
    defaultMode: 'live',
  },
  descriptorProvidedConfiguration: false,
  cardConfiguration: {
    enabled: true,
    debitEnabled: true,
    prepaidEnabled: false,
    foreignCardsAllowed: false,
    threeDsRequired: true,
    allowDirectTokenCreation: false,
  },
  qrScanConfiguration: {
    enabled: true,
    forbiddenQrScanGateways: [
      'wechat'
    ],
  },
  convenienceConfiguration: {
    enabled: true,
    expiration: 'P3D',
  },
  paidyConfiguration: {
    enabled: false,
  },
  qrMerchantConfiguration: {
    enabled: false,
  },
  onlineConfiguration: {
    enabled: true,
  },
  bankTransferConfiguration: {
    enabled: true,
    matchAmount: true,
    expiration: 'P7D',
    virtualBankAccountsThreshold: 50,
    virtualBankAccountsFetchCount: 25,
    defaultExtensionPeriod: 'P3D',
    maximumExtensionPeriod: 'P30D',
    automaticExtensionEnabled: true,
    chargeRequestNotificationEnabled: true,
    depositReceivedNotificationEnabled: true,
    remindNotificationPeriod: 'P2D',
    remindNotificationEnabled: true,
  },
  platformCredentialsEnabled: true,
  taggedPlatformCredentialsEnabled: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

