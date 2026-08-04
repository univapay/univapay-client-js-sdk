
# Merchant Webhook Installment Plan Configuration

Installment plan configuration.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookInstallmentPlanConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables installment plan features for eligible payments. |
| `cardProcessor` | [`CardProcessorInstallmentConfig \| undefined`](../../doc/models/card-processor-installment-config.md) | Optional | Card-processor capabilities available for installment payments. |
| `supportedPaymentTypes` | `string[] \| null \| undefined` | Optional | Payment types that can use installment plans. |
| `minChargeAmount` | [`MerchantWebhookMoneyAmount \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Monetary amount object serialized by backend config models. |
| `maxPayoutPeriod` | `string \| null \| undefined` | Optional | Maximum payout delay allowed for installment settlements. |
| `onlyWithProcessor` | `boolean \| null \| undefined` | Optional | Restricts installment use to processor-backed flows. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookInstallmentPlanConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookInstallmentPlanConfiguration: MerchantWebhookInstallmentPlanConfiguration = {
  enabled: true,
  cardProcessor: {
    revolving: true,
    fixedCycle: true,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  supportedPaymentTypes: [
    'card'
  ],
  minChargeAmount: {
    amount: 3000,
    currency: 'JPY',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  maxPayoutPeriod: 'P12M',
  onlyWithProcessor: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

