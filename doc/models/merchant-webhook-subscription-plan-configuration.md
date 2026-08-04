
# Merchant Webhook Subscription Plan Configuration

Subscription plan configuration.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookSubscriptionPlanConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables limited-cycle subscription plans. |
| `fixedCycle` | `boolean \| null \| undefined` | Optional | Allows plans limited by a fixed number of cycles. |
| `fixedCycleAmount` | `boolean \| null \| undefined` | Optional | Allows plans limited by a total target amount. |
| `supportedPaymentTypes` | `string[] \| null \| undefined` | Optional | Payment types that can use subscription plans. |
| `minChargeAmount` | [`MerchantWebhookMoneyAmount \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Monetary amount object serialized by backend config models. |
| `maxPayoutPeriod` | `string \| null \| undefined` | Optional | Maximum payout delay allowed for subscription plan settlements. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookSubscriptionPlanConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookSubscriptionPlanConfiguration: MerchantWebhookSubscriptionPlanConfiguration = {
  enabled: true,
  fixedCycle: true,
  fixedCycleAmount: true,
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
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

