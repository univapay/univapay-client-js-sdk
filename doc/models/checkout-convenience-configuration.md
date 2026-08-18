
# Checkout Convenience Configuration

Convenience-store (konbini) payment settings applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutConvenienceConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether convenience-store payments are enabled. |
| `expiration` | `string \| undefined` | Optional | ISO-8601 duration before a convenience-store payment expires. |
| `expirationTimeShift` | [`ExpirationTimeShift \| undefined`](../../doc/models/expiration-time-shift.md) | Optional | Time-of-day override applied when calculating expirations, shared by convenience-store and bank-transfer configuration. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutConvenienceConfiguration } from 'univapay-client-sdk';

const checkoutConvenienceConfiguration: CheckoutConvenienceConfiguration = {
  enabled: true,
  expiration: 'PT720H',
  expirationTimeShift: {
    value: 'value4',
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

