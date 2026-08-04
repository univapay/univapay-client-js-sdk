
# Merchant Webhook Recurring Cvv Confirmation Config

CVV confirmation rules for recurring token charges.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookRecurringCvvConfirmationConfig`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables recurring-charge CVV confirmation checks. |
| `threshold` | [`MerchantWebhookMoneyAmount[] \| null \| undefined`](../../doc/models/merchant-webhook-money-amount.md) | Optional | Amount thresholds that trigger CVV confirmation. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookRecurringCvvConfirmationConfig,
} from 'univapay-client-sdk';

const merchantWebhookRecurringCvvConfirmationConfig: MerchantWebhookRecurringCvvConfirmationConfig = {
  enabled: false,
  threshold: [
    null,
    {
    },
    {
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

