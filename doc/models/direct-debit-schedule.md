
# Direct Debit Schedule

The key dates for one debit cycle. Use these to work out whether the current month's registration window is still open.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitSchedule`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantBankAccountTransferDate` | `string \| undefined` | Optional | The date funds are pulled from consumer accounts (指定振替日). |
| `merchantBankAccountRegistrationDeadline` | `string \| undefined` | Optional | The date by which the bank must receive the signed direct debit mandate (振替依頼書到着期限). |
| `merchantBankTransferUploadDeadline` | `string \| undefined` | Optional | The last date transfers can be registered or edited for this cycle (振替データアップロード期限). After this, transfers lock. |
| `platformResultRegistrationDate` | `string \| undefined` | Optional | The date transfer results are reflected on the platform (振替結果反映日). |
| `platformScheduledPayout` | `string \| undefined` | Optional | The date collected funds are paid out to the merchant (支払日). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { DirectDebitSchedule } from 'univapay-client-sdk';

const directDebitSchedule: DirectDebitSchedule = {
  merchantBankAccountTransferDate: '2026-03-14',
  merchantBankAccountRegistrationDeadline: '2026-02-20',
  merchantBankTransferUploadDeadline: '2026-03-04',
  platformResultRegistrationDate: '2026-03-24',
  platformScheduledPayout: '2026-03-31',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

