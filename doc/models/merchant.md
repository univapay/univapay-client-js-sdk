
# Merchant

Merchant resource returned by the backend `FullMerchantWithGroupRoles` formatter for merchant-authenticated callers.

*This model accepts additional fields of type unknown.*

## Structure

`Merchant`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Merchant identifier. |
| `verificationDataId` | `string \| null \| undefined` | Optional | Verification data identifier associated with the merchant. |
| `name` | `string \| undefined` | Optional | Merchant display name. |
| `email` | `string \| undefined` | Optional | Primary merchant email address. |
| `notificationEmail` | `string \| null \| undefined` | Optional | Merchant notification email address. |
| `financeNotificationEmail` | `string \| null \| undefined` | Optional | Merchant finance notification email address. |
| `verified` | `boolean \| undefined` | Optional | Whether the merchant has completed verification. |
| `configuration` | [`MerchantWebhookConfiguration \| undefined`](../../doc/models/merchant-webhook-configuration.md) | Optional | Merchant configuration snapshot serialized by gyron-payments-api. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the merchant was created. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Merchant } from 'univapay-client-sdk';

const merchant: Merchant = {
  id: '11ef0000-0000-4000-8000-000000000020',
  verificationDataId: '11ef0000-0000-4000-8000-000000000021',
  name: 'Example Merchant',
  email: 'owner@example.com',
  notificationEmail: 'alerts@example.com',
  financeNotificationEmail: 'finance@example.com',
  verified: true,
  configuration: {
    percentFee: 3.6,
    country: 'JP',
    language: 'ja',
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
    userTransactionsConfiguration: {
      enabled: true,
      notifyCustomer: true,
      notifyOnWebhookFailure: true,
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
    cardBrandPercentFees: {
      visa: 3.6,
      mastercard: 3.6,
      jcb: 3.8,
    },
    cardConfiguration: {
      enabled: true,
      debitEnabled: true,
      prepaidEnabled: false,
      threeDsRequired: true,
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
    onlineConfiguration: {
      enabled: true,
    },
    bankTransferConfiguration: {
      enabled: true,
      matchAmount: true,
      expiration: 'P7D',
    },
  },
  createdOn: '2026-04-09T07:35:50.000000Z',
};
```

