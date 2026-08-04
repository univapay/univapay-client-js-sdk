
# Token Create Konbini Data

Token Create Konbini Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateKonbiniData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customerName` | `string` | Required | Customer name. |
| `convenienceStore` | [`BaseKonbiniDataConvenienceStore`](../../doc/models/base-konbini-data-convenience-store.md) | Required | Base Konbini Data Convenience Store schema. |
| `expirationPeriod` | `string \| undefined` | Optional | ISO-8601 Duration (e.g., 'P7D'). Default is 30 days. |
| `phoneNumber` | [`TokenCreatePhoneNumber`](../../doc/models/token-create-phone-number.md) | Required | Token Create Phone Number schema. |
| `expirationTimeShift` | `string \| undefined` | Optional | Expiration time shift value. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BaseKonbiniDataConvenienceStore,
  TokenCreateKonbiniData,
} from 'univapay-client-sdk';

const tokenCreateKonbiniData: TokenCreateKonbiniData = {
  customerName: 'Taro Yamada',
  convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
  phoneNumber: {
    countryCode: '81',
    localNumber: '08012341234',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  expirationPeriod: 'P7D',
  expirationTimeShift: '23:59:59+09:00',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

