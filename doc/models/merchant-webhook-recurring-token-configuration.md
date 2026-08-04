
# Merchant Webhook Recurring Token Configuration

Recurring token configuration inherited by the merchant.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookRecurringTokenConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `recurringType` | `string \| null \| undefined` | Optional | Merchant recurring-token privilege. |
| `chargeWaitPeriod` | `string \| null \| undefined` | Optional | ISO-8601 duration to wait before first recurring charge. |
| `cardChargeCvvConfirmation` | [`MerchantWebhookRecurringCvvConfirmationConfig \| undefined`](../../doc/models/merchant-webhook-recurring-cvv-confirmation-config.md) | Optional | CVV confirmation rules for recurring token charges. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookRecurringTokenConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookRecurringTokenConfiguration: MerchantWebhookRecurringTokenConfiguration = {
  recurringType: 'infinite',
  chargeWaitPeriod: 'P7D',
  cardChargeCvvConfirmation: {
    enabled: false,
    threshold: [
      null
    ],
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

