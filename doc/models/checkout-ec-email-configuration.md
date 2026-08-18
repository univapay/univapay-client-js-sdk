
# Checkout Ec Email Configuration

Email-related EC checkout settings.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutEcEmailConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether EC email receipts are enabled. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutEcEmailConfiguration } from 'univapay-client-sdk';

const checkoutEcEmailConfiguration: CheckoutEcEmailConfiguration = {
  enabled: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

