
# Bank Transfer Ledger

Single bank transfer ledger entry associated with a charge.

*This model accepts additional fields of type unknown.*

## Structure

`BankTransferLedger`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `bankLedgerType` | [`BankTransferLedgerBankLedgerType \| undefined`](../../doc/models/bank-transfer-ledger-bank-ledger-type.md) | Optional | Bank Transfer Ledger Bank Ledger Type schema. |
| `amount` | `number \| undefined` | Optional | Amount in the smallest currency unit. |
| `balance` | `number \| undefined` | Optional | Current balance in the smallest currency unit. |
| `virtualBankAccountHolderName` | `string \| undefined` | Optional | Virtual bank account holder name. |
| `virtualBankAccountNumber` | `string \| undefined` | Optional | Virtual bank account number. |
| `virtualAccountId` | `string \| undefined` | Optional | Virtual account id value. |
| `transactionDate` | `string \| undefined` | Optional | Transaction date. |
| `transactionTimestamp` | `string \| undefined` | Optional | Transaction timestamp. |
| `mode` | [`BankTransferLedgerMode \| undefined`](../../doc/models/bank-transfer-ledger-mode.md) | Optional | Bank Transfer Ledger Mode schema. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BankTransferLedger,
  BankTransferLedgerBankLedgerType,
  BankTransferLedgerMode,
} from 'univapay-client-sdk';

const bankTransferLedger: BankTransferLedger = {
  bankLedgerType: BankTransferLedgerBankLedgerType.Deposit,
  amount: 1000,
  balance: 1000,
  virtualBankAccountHolderName: 'TARO YAMADA',
  virtualBankAccountNumber: '1234567',
  virtualAccountId: 'va_12345',
  transactionDate: '2026-04-09',
  transactionTimestamp: '2026-04-09T07:35:50Z',
  mode: BankTransferLedgerMode.Live,
  createdOn: '2026-04-09T07:35:50Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

