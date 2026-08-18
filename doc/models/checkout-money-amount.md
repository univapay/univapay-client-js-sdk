
# Checkout Money Amount

Monetary amount used by checkout configuration limits and thresholds.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutMoneyAmount`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number \| undefined` | Optional | Amount in the smallest unit of the currency. |
| `amountFormatted` | `number \| undefined` | Optional | Amount formatted for display. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutMoneyAmount } from 'univapay-client-sdk';

const checkoutMoneyAmount: CheckoutMoneyAmount = {
  amount: 1000,
  amountFormatted: 1000,
  currency: 'JPY',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

