
# Checkout Ec Products Configuration

Product-related EC checkout settings.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutEcProductsConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether EC product line items are enabled. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutEcProductsConfiguration } from 'univapay-client-sdk';

const checkoutEcProductsConfiguration: CheckoutEcProductsConfiguration = {
  enabled: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

