
# Base Konbini Data

Base Konbini Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`BaseKonbiniData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customerName` | `string \| undefined` | Optional | Customer name. |
| `convenienceStore` | [`BaseKonbiniDataConvenienceStore \| undefined`](../../doc/models/base-konbini-data-convenience-store.md) | Optional | Base Konbini Data Convenience Store schema. |
| `expirationPeriod` | `string \| undefined` | Optional | ISO-8601 Duration (e.g., 'P7D'). Default is 30 days. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BaseKonbiniData,
  BaseKonbiniDataConvenienceStore,
} from 'univapay-client-sdk';

const baseKonbiniData: BaseKonbiniData = {
  customerName: 'Taro Yamada',
  convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
  expirationPeriod: 'P7D',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

