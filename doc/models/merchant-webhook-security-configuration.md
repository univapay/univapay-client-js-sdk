
# Merchant Webhook Security Configuration

Merchant-level fraud and refund safety settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookSecurityConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `cardChargeCooldown` | `string \| null \| undefined` | Optional | ISO-8601 duration between card charge attempts. |
| `subscriptionCooldown` | `string \| null \| undefined` | Optional | ISO-8601 duration between subscription charge attempts. |
| `idempotentCardChargeCooldown` | `string \| null \| undefined` | Optional | ISO-8601 duration for reusing an idempotent card charge key. |
| `idempotentSubscriptionCooldown` | `string \| null \| undefined` | Optional | ISO-8601 duration for reusing an idempotent subscription key. |
| `restrictIpAfterFailedCharge` | [`RestrictIpAfterFailedChargeConfig \| undefined`](../../doc/models/restrict-ip-after-failed-charge-config.md) | Optional | IP restriction policy applied after repeated failed charges. |
| `inspectSuspiciousLoginAfter` | `string \| null \| undefined` | Optional | Look-back period used to review suspicious login activity. |
| `refundPercentLimit` | `number \| null \| undefined` | Optional | Maximum refund-to-sales percentage allowed before restriction. |
| `limitChargeByCardConfiguration` | [`MerchantWebhookLimitChargeByCardConfiguration \| undefined`](../../doc/models/merchant-webhook-limit-charge-by-card-configuration.md) | Optional | Per-card velocity limit configuration. |
| `confirmationRequired` | `boolean \| null \| undefined` | Optional | Requires confirmation before protected refund actions proceed. |
| `minRefundThreshold` | `number \| null \| undefined` | Optional | Minimum refund amount, in minor units, subject to confirmation checks. |
| `limitRefundBySales` | [`MerchantWebhookLimitRefundBySalesConfiguration \| undefined`](../../doc/models/merchant-webhook-limit-refund-by-sales-configuration.md) | Optional | Refund-limiting configuration based on sales history. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookSecurityConfiguration } from 'univapay-client-sdk';

const merchantWebhookSecurityConfiguration: MerchantWebhookSecurityConfiguration = {
  cardChargeCooldown: 'PT5M',
  subscriptionCooldown: 'PT10M',
  idempotentCardChargeCooldown: 'idempotent_card_charge_cooldown2',
  idempotentSubscriptionCooldown: 'idempotent_subscription_cooldown6',
  restrictIpAfterFailedCharge: {
    enabled: true,
    count: 5,
    cooldown: 'PT1H',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  refundPercentLimit: 100,
  confirmationRequired: false,
  minRefundThreshold: 100,
  limitRefundBySales: {
    enabled: true,
    period: 'monthly',
    rollingWindow: true,
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

