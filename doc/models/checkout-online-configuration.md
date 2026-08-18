
# Checkout Online Configuration

Online redirect/wallet payment feature toggle.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutOnlineConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether online redirect/wallet payments are enabled. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutOnlineConfiguration } from 'univapay-client-sdk';

const checkoutOnlineConfiguration: CheckoutOnlineConfiguration = {
  enabled: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

