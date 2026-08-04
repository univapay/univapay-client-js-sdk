
# Merchant Webhook Limit Charge by Card Configuration

Per-card velocity limit configuration.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookLimitChargeByCardConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `quantityOfCharges` | `number \| undefined` | Optional | Maximum number of charges allowed in the time window. |
| `durationWindow` | `string \| undefined` | Optional | ISO-8601 duration for the rolling window. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookLimitChargeByCardConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookLimitChargeByCardConfiguration: MerchantWebhookLimitChargeByCardConfiguration = {
  quantityOfCharges: 5,
  durationWindow: 'PT24H',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

