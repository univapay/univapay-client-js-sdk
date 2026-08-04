
# Token Create Bank Transfer Data

Token Create Bank Transfer Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateBankTransferData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | `string` | Required | The bank brand identifier (e.g., 'aozora_bank'). |
| `expirationPeriod` | `string \| undefined` | Optional | ISO 8601 duration format (e.g., 'PT168H'). |
| `expirationTimeShift` | `string \| undefined` | Optional | Time shift applied to the expiration, typically pushing it to the end of the day  in a specific timezone (e.g., '23:59:59+09:00'). |
| `name` | `string \| undefined` | Optional | The name of the customer initiating the transfer. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreateBankTransferData } from 'univapay-client-sdk';

const tokenCreateBankTransferData: TokenCreateBankTransferData = {
  brand: 'aozora_bank',
  expirationPeriod: 'PT168H',
  expirationTimeShift: '23:59:59+09:00',
  name: 'Taro Yamada',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

