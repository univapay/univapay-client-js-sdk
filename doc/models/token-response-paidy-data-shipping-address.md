
# Token Response Paidy Data Shipping Address

Shipping address returned for a Paidy token.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponsePaidyDataShippingAddress`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `zip` | `string \| null \| undefined` | Optional | Japanese postal code. |
| `line1` | `string \| null \| undefined` | Optional | Primary street address line. |
| `line2` | `string \| null \| undefined` | Optional | Secondary street address line. |
| `city` | `string \| null \| undefined` | Optional | City or locality. |
| `state` | `string \| null \| undefined` | Optional | State or prefecture. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponsePaidyDataShippingAddress } from 'univapay-client-sdk';

const tokenResponsePaidyDataShippingAddress: TokenResponsePaidyDataShippingAddress = {
  zip: '105-0011',
  line1: '1-1-1',
  city: 'Minato',
  state: 'Tokyo',
};
```

