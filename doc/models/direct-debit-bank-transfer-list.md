
# Direct Debit Bank Transfer List

Paginated list of direct debit bank transfers.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitBankTransferList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`DirectDebitBankTransfer[] \| undefined`](../../doc/models/direct-debit-bank-transfer.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  DirectDebitBankAccountType,
  DirectDebitBankTransferError,
  DirectDebitBankTransferList,
  DirectDebitBankTransferLock,
  DirectDebitBankTransferStatus,
  DirectDebitDebitDate,
} from 'univapay-client-sdk';

const directDebitBankTransferList: DirectDebitBankTransferList = {
  items: [
    {
      id: '2594976',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      bankAccountId: '1098116',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      amount: BigInt(1000),
      debitDate: DirectDebitDebitDate.Fourteen,
      calculatedDebitDate: '2026-03-14',
      lock: DirectDebitBankTransferLock.Unlocked,
      status: DirectDebitBankTransferStatus.Awaiting,
      error: null,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: '2594977',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      bankAccountId: '1098117',
      userNumber: 'SD02688329',
      bankCode: '0009',
      bankName: 'ﾐﾂｲｽﾐﾄﾓ',
      branchCode: '221',
      bankAccountType: DirectDebitBankAccountType.Current,
      bankAccountName: 'ｽｽﾞｷﾀﾛｳ',
      bankAccountNumber: '7654321',
      amount: BigInt(1850),
      debitDate: DirectDebitDebitDate.TwentySeven,
      calculatedDebitDate: '2026-03-27',
      lock: DirectDebitBankTransferLock.Locked,
      status: DirectDebitBankTransferStatus.Failed,
      error: DirectDebitBankTransferError.InsufficientFunds,
      createdOn: '2026-04-10T09:12:04.000Z',
      updatedOn: '2026-04-12T11:03:41.000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

