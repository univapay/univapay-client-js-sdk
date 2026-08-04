
# Merchant Webhook Money Amount

Monetary amount object serialized by backend config models.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookMoneyAmount`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number \| undefined` | Optional | Amount in minor currency units. |
| `currency` | `string \| undefined` | Optional | ISO 4217 currency code. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookMoneyAmount } from 'univapay-client-sdk';

const merchantWebhookMoneyAmount: MerchantWebhookMoneyAmount = {
  amount: 1000,
  currency: 'JPY',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

