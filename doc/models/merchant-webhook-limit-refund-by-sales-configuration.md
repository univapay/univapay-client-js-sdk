
# Merchant Webhook Limit Refund by Sales Configuration

Refund-limiting configuration based on sales history.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookLimitRefundBySalesConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables sales-based refund limit checks. |
| `period` | `string \| null \| undefined` | Optional | Sales aggregation period used to evaluate refund limits. |
| `rollingWindow` | `boolean \| null \| undefined` | Optional | Uses a rolling window instead of fixed calendar periods. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookLimitRefundBySalesConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookLimitRefundBySalesConfiguration: MerchantWebhookLimitRefundBySalesConfiguration = {
  enabled: true,
  period: 'monthly',
  rollingWindow: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

