
# Token Response Konbini Data

Token Response Konbini Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseKonbiniData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customerName` | `string \| undefined` | Optional | Customer name. |
| `convenienceStore` | [`BaseKonbiniDataConvenienceStore \| undefined`](../../doc/models/base-konbini-data-convenience-store.md) | Optional | Base Konbini Data Convenience Store schema. |
| `expirationPeriod` | `string \| undefined` | Optional | ISO-8601 Duration (e.g., 'P7D'). Default is 30 days. |
| `expirationTimeShift` | `string \| null \| undefined` | Optional | Time shift applied to the expiration, typically pushing it to the end of the day in a specific timezone (e.g., '23:59:59.999999+09:00'). |
| `phoneNumber` | [`TokenResponsePhoneNumber \| undefined`](../../doc/models/token-response-phone-number.md) | Optional | Token Response Phone Number schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BaseKonbiniDataConvenienceStore,
  TokenResponseKonbiniData,
} from 'univapay-client-sdk';

const tokenResponseKonbiniData: TokenResponseKonbiniData = {
  customerName: 'Taro Yamada',
  convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
  expirationPeriod: 'P7D',
  expirationTimeShift: null,
  phoneNumber: {
    countryCode: 81,
    localNumber: '08012341234',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

