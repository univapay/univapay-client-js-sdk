
# Token Response Paidy Data

Token Response Paidy Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponsePaidyData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paidyToken` | `string` | Required | One-time token issued by the Paidy SDK/widget on the client side. |
| `phoneNumber` | `string \| null \| undefined` | Optional | Consumer phone number in Japanese format. |
| `shippingAddress` | [`TokenResponsePaidyDataShippingAddress \| undefined`](../../doc/models/token-response-paidy-data-shipping-address.md) | Optional | Shipping address returned for a Paidy token. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponsePaidyData } from 'univapay-client-sdk';

const tokenResponsePaidyData: TokenResponsePaidyData = {
  paidyToken: 'paidy-token-abc123',
  phoneNumber: '08012341234',
  shippingAddress: {
    zip: '105-0011',
    line1: '1-1-1',
    city: 'Minato',
    state: 'Tokyo',
  },
};
```

