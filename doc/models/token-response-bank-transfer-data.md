
# Token Response Bank Transfer Data

Token Response Bank Transfer Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseBankTransferData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | `string \| undefined` | Optional | The bank brand identifier (e.g., 'aozora_bank'). |
| `expirationPeriod` | `string \| undefined` | Optional | ISO 8601 duration format (e.g., 'PT168H'). |
| `expirationTimeShift` | `string \| undefined` | Optional | Time shift applied to the expiration, typically pushing it to the end of the day  in a specific timezone (e.g., '23:59:59+09:00'). |
| `bankCode` | `string \| null \| undefined` | Optional | Bank code value. |
| `bankName` | `string \| null \| undefined` | Optional | Bank name value. |
| `branchCode` | `string \| null \| undefined` | Optional | Bank branch code. |
| `branchName` | `string \| null \| undefined` | Optional | Bank branch name. |
| `accountNumber` | `string \| null \| undefined` | Optional | Bank account number. |
| `accountHolderName` | `string \| null \| undefined` | Optional | Bank account holder name. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseBankTransferData } from 'univapay-client-sdk';

const tokenResponseBankTransferData: TokenResponseBankTransferData = {
  brand: 'aozora_bank',
  expirationPeriod: 'PT168H',
  expirationTimeShift: '23:59:59+09:00',
  bankCode: '0310',
  bankName: 'GMOあおぞらネット銀行',
  branchCode: '123',
  branchName: 'Test Branch',
  accountNumber: '1234567',
  accountHolderName: 'TARO YAMADA',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

