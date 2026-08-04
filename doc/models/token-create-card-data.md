
# Token Create Card Data

Token Create Card Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateCardData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `cardholder` | `string \| undefined` | Optional | Cardholder name. |
| `cardNumber` | `string` | Required | Card number. |
| `expMonth` | `string` | Required | Card expiration month. |
| `expYear` | `string` | Required | Card expiration year. |
| `cvv` | `string \| null \| undefined` | Optional | Card security code. |
| `line1` | `string \| undefined` | Optional | Primary street address line. |
| `line2` | `string \| undefined` | Optional | Secondary street address line. |
| `state` | `string \| undefined` | Optional | State or prefecture. |
| `city` | `string \| undefined` | Optional | City or locality. |
| `country` | `string \| undefined` | Optional | Country code. |
| `zip` | `string \| undefined` | Optional | Postal code. |
| `phoneNumber` | [`TokenCreatePhoneNumber \| undefined`](../../doc/models/token-create-phone-number.md) | Optional | Token Create Phone Number schema. |
| `cvvAuthorize` | [`TokenCreateCardDataCvvAuthorize \| undefined`](../../doc/models/token-create-card-data-cvv-authorize.md) | Optional | Token Create Card Data Cvv Authorize schema. |
| `threeDs` | [`TokenCreateCardDataThreeDs \| undefined`](../../doc/models/token-create-card-data-three-ds.md) | Optional | Token Create Card Data Three Ds schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreateCardData } from 'univapay-client-sdk';

const tokenCreateCardData: TokenCreateCardData = {
  cardNumber: '4242424242424242',
  expMonth: '12',
  expYear: '2026',
  cardholder: 'cardholder8',
  cvv: 'cvv0',
  line1: 'line14',
  line2: 'line26',
  state: 'state2',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

