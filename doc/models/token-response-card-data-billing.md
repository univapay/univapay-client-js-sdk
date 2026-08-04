
# Token Response Card Data Billing

Token Response Card Data Billing schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseCardDataBilling`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `line1` | `string \| null \| undefined` | Optional | Primary street address line. |
| `line2` | `string \| null \| undefined` | Optional | Secondary street address line. |
| `state` | `string \| null \| undefined` | Optional | State or prefecture. |
| `city` | `string \| null \| undefined` | Optional | City or locality. |
| `country` | `string \| null \| undefined` | Optional | Country code. |
| `zip` | `string \| null \| undefined` | Optional | Postal code. |
| `phoneNumber` | [`TokenResponsePhoneNumber \| undefined`](../../doc/models/token-response-phone-number.md) | Optional | Token Response Phone Number schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseCardDataBilling } from 'univapay-client-sdk';

const tokenResponseCardDataBilling: TokenResponseCardDataBilling = {
  line1: '1-1-1',
  line2: 'Shibakoen',
  state: 'Tokyo',
  city: 'Minato',
  country: 'JP',
  zip: '105-0011',
  phoneNumber: {
    countryCode: 81,
    localNumber: '08012341234',
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

