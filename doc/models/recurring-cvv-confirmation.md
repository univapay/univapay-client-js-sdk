
# Recurring Cvv Confirmation

CVV re-confirmation policy applied to recurring card charges (subscriptions and tokens with recurring privilege).

*This model accepts additional fields of type unknown.*

## Structure

`RecurringCvvConfirmation`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether CVV re-confirmation is required for recurring card charges. Resolves to `false` when not configured. |
| `threshold` | [`CheckoutMoneyAmount[] \| null \| undefined`](../../doc/models/checkout-money-amount.md) | Optional | Amount thresholds above which CVV re-confirmation is required. `null` when no threshold is configured. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { RecurringCvvConfirmation } from 'univapay-client-sdk';

const recurringCvvConfirmation: RecurringCvvConfirmation = {
  enabled: false,
  threshold: [
    null,
    {
    }
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

