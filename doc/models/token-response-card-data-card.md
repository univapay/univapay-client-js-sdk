
# Token Response Card Data Card

Token Response Card Data Card schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseCardDataCard`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `cardholder` | `string \| undefined` | Optional | Cardholder name. |
| `expMonth` | `number \| undefined` | Optional | Card expiration month. |
| `expYear` | `number \| undefined` | Optional | Card expiration year. |
| `cardBin` | `string \| undefined` | Optional | Card bin value. |
| `lastFour` | `string \| undefined` | Optional | Last four value. |
| `brand` | `string \| undefined` | Optional | Brand or network name. |
| `cardType` | `string \| undefined` | Optional | Card type value. |
| `country` | `string \| undefined` | Optional | Country code. |
| `category` | `string \| null \| undefined` | Optional | Category value. |
| `issuer` | `string \| null \| undefined` | Optional | Issuer value. |
| `subBrand` | `string \| undefined` | Optional | Sub brand value. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseCardDataCard } from 'univapay-client-sdk';

const tokenResponseCardDataCard: TokenResponseCardDataCard = {
  cardholder: 'TARO YAMADA',
  expMonth: 12,
  expYear: 2026,
  cardBin: '424242',
  lastFour: '4242',
  brand: 'visa',
  cardType: 'credit',
  country: 'JP',
  category: 'standard',
  issuer: null,
  subBrand: 'none',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

