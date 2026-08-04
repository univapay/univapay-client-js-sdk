
# Merchant Webhook Subscription Configuration

Subscription feature configuration.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookSubscriptionConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables subscription payments. |
| `failedChargesToCancel` | `number \| null \| undefined` | Optional | Number of failed charges allowed before cancellation. |
| `suspendOnCancel` | `boolean \| null \| undefined` | Optional | Suspends the subscription when its latest charge is canceled. |
| `allowMerchantAmountPatch` | `boolean \| null \| undefined` | Optional | Allows merchants to update scheduled subscription amounts. |
| `allowMerchantDueDatePatch` | `boolean \| null \| undefined` | Optional | Allows merchants to update scheduled subscription due dates. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookSubscriptionConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookSubscriptionConfiguration: MerchantWebhookSubscriptionConfiguration = {
  enabled: true,
  failedChargesToCancel: 3,
  suspendOnCancel: true,
  allowMerchantAmountPatch: false,
  allowMerchantDueDatePatch: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

