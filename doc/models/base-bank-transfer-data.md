
# Base Bank Transfer Data

Base Bank Transfer Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`BaseBankTransferData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | `string \| undefined` | Optional | The bank brand identifier (e.g., 'aozora_bank'). |
| `expirationPeriod` | `string \| undefined` | Optional | ISO 8601 duration format (e.g., 'PT168H'). |
| `expirationTimeShift` | `string \| undefined` | Optional | Time shift applied to the expiration, typically pushing it to the end of the day  in a specific timezone (e.g., '23:59:59+09:00'). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { BaseBankTransferData } from 'univapay-client-sdk';

const baseBankTransferData: BaseBankTransferData = {
  brand: 'aozora_bank',
  expirationPeriod: 'PT168H',
  expirationTimeShift: '23:59:59+09:00',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

