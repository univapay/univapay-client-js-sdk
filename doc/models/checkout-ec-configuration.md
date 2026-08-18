
# Checkout Ec Configuration

EC checkout feature toggles for hosted email receipts and product line items.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutEcConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `ecEmail` | [`CheckoutEcEmailConfiguration \| undefined`](../../doc/models/checkout-ec-email-configuration.md) | Optional | Email-related EC checkout settings. |
| `ecProducts` | [`CheckoutEcProductsConfiguration \| undefined`](../../doc/models/checkout-ec-products-configuration.md) | Optional | Product-related EC checkout settings. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutEcConfiguration } from 'univapay-client-sdk';

const checkoutEcConfiguration: CheckoutEcConfiguration = {
  ecEmail: {
    enabled: false,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  ecProducts: {
    enabled: false,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

