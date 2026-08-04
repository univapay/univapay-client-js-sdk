
# Bank Transfer Ledger List

Paginated list of bank transfer ledger entries.

*This model accepts additional fields of type unknown.*

## Structure

`BankTransferLedgerList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`BankTransferLedger[] \| undefined`](../../doc/models/bank-transfer-ledger.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching resources. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BankTransferLedgerBankLedgerType,
  BankTransferLedgerList,
  BankTransferLedgerMode,
} from 'univapay-client-sdk';

const bankTransferLedgerList: BankTransferLedgerList = {
  items: [
    {
      bankLedgerType: BankTransferLedgerBankLedgerType.Payment,
      amount: 1000,
      balance: 0,
      virtualBankAccountHolderName: 'test holder name',
      virtualBankAccountNumber: '1234567',
      virtualAccountId: 'test account id',
      transactionDate: '2024-06-25',
      transactionTimestamp: '2024-06-25T07:29:16.367347Z',
      mode: BankTransferLedgerMode.Test,
      createdOn: '2024-06-25T07:29:16.373181Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      bankLedgerType: BankTransferLedgerBankLedgerType.Deposit,
      amount: 1000,
      balance: 1000,
      virtualBankAccountHolderName: 'test holder name',
      virtualBankAccountNumber: '1234567',
      virtualAccountId: 'test account id',
      transactionDate: '2024-06-25',
      transactionTimestamp: '2024-06-25T07:29:16.36731Z',
      mode: BankTransferLedgerMode.Test,
      createdOn: '2024-06-25T07:29:16.368093Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  totalHits: 2,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

