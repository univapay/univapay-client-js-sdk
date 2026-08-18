
# Token Create Paidy Data

Token Create Paidy Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreatePaidyData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paidyToken` | `string` | Required | One-time token issued by the Paidy SDK/widget on the client side. |
| `shippingAddress` | [`TokenCreatePaidyDataShippingAddress`](../../doc/models/token-create-paidy-data-shipping-address.md) | Required | Shipping address for a Paidy token. `zip` is required; the server additionally requires at least one of `line1`, `line2`, `city`, or `state` to be present (not enforceable at the schema level). |
| `phoneNumber` | `string \| undefined` | Optional | Consumer phone number in Japanese format (e.g., '08012341234'). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreatePaidyData } from 'univapay-client-sdk';

const tokenCreatePaidyData: TokenCreatePaidyData = {
  paidyToken: 'paidy-token-abc123',
  shippingAddress: {
    zip: '105-0011',
    line1: '1-1-1',
    city: 'Minato',
    state: 'Tokyo',
  },
  phoneNumber: '08012341234',
};
```

