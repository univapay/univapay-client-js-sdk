
# Token Create Paidy Data Shipping Address

Shipping address for a Paidy token. `zip` is required; the server additionally requires at least one of `line1`, `line2`, `city`, or `state` to be present (not enforceable at the schema level).

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreatePaidyDataShippingAddress`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `zip` | `string` | Required | Japanese postal code (e.g., '105-0011'). |
| `line1` | `string \| undefined` | Optional | Primary street address line. |
| `line2` | `string \| undefined` | Optional | Secondary street address line. |
| `city` | `string \| undefined` | Optional | City or locality. |
| `state` | `string \| undefined` | Optional | State or prefecture. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreatePaidyDataShippingAddress } from 'univapay-client-sdk';

const tokenCreatePaidyDataShippingAddress: TokenCreatePaidyDataShippingAddress = {
  zip: '105-0011',
  line1: '1-1-1',
  city: 'Minato',
  state: 'Tokyo',
};
```

