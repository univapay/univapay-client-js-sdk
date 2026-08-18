
# Checkout Paidy Configuration

Paidy payment feature toggle.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutPaidyConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether Paidy payments are enabled. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutPaidyConfiguration } from 'univapay-client-sdk';

const checkoutPaidyConfiguration: CheckoutPaidyConfiguration = {
  enabled: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

