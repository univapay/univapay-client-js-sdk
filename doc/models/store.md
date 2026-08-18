
# Store

Store resource returned by the backend `FullStore` formatter. It combines core store identity with the resolved configuration snapshot used for runtime policy evaluation.

*This model accepts additional fields of type unknown.*

## Structure

`Store`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Store identifier. |
| `name` | `string \| undefined` | Optional | Store display name. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the store was created. |
| `configuration` | [`MerchantWebhookConfiguration \| undefined`](../../doc/models/merchant-webhook-configuration.md) | Optional | Store-scoped configuration snapshot serialized by gyron-payments-api. It uses the same flattened serializer as merchant configuration, but omits `transfer_schedule`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Store } from 'univapay-client-sdk';

const store: Store = {
  id: '11ef0000-0000-4000-8000-000000000022',
  name: 'Tokyo Store',
  createdOn: '2026-04-09T07:35:50.000000Z',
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
};
```

