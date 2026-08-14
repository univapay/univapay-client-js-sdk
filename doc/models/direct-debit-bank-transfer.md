
# Direct Debit Bank Transfer

A single scheduled pull of funds from a registered bank account. The bank account details are copied onto the transfer at registration time, so later edits to the account do not change past transfers.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitBankTransfer`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier of a direct debit bank transfer (振替ID).<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `legacyStoreId` | `string \| undefined` | Optional | Identifier of the merchant in the legacy direct debit system.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `merchantId` | `string \| undefined` | Optional | The merchant that owns this transfer. |
| `bankAccountId` | `string \| undefined` | Optional | Unique identifier of a direct debit bank account (銀行口座ID).<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `userNumber` | `string \| undefined` | Optional | The merchant's own membership number for the consumer (会員番号). Alphanumeric.<br><br>**Constraints**: *Pattern*: `^[a-zA-Z0-9]+$` |
| `bankCode` | `string \| undefined` | Optional | Four-digit code identifying the consumer's bank (銀行コード).<br><br>**Constraints**: *Minimum Length*: `4`, *Maximum Length*: `4`, *Pattern*: `^[0-9]{4}$` |
| `bankName` | `string \| undefined` | Optional | Bank name in half-width katakana (銀行名).<br><br>**Constraints**: *Maximum Length*: `15` |
| `branchCode` | `string \| undefined` | Optional | Three-digit code identifying the bank branch (支店コード).<br><br>**Constraints**: *Minimum Length*: `3`, *Maximum Length*: `3`, *Pattern*: `^[0-9]{3}$` |
| `bankAccountType` | [`DirectDebitBankAccountType \| undefined`](../../doc/models/direct-debit-bank-account-type.md) | Optional | Deposit account type (預金種類) — `regular` (普通), `current` (当座), `savings` (貯蓄) or `others` (その他). |
| `bankAccountName` | `string \| undefined` | Optional | Account holder name (口座名義), in half-width katakana. Full-width characters are rejected by the bank.<br><br>**Constraints**: *Maximum Length*: `30`, *Pattern*: `^[A-Z0-9ｱ-ﾝﾞﾟ().\- ]{1,30}$` |
| `bankAccountNumber` | `string \| undefined` | Optional | Seven-digit account number (口座番号).<br><br>**Constraints**: *Minimum Length*: `7`, *Maximum Length*: `7`, *Pattern*: `^[0-9]{7}$` |
| `amount` | `bigint \| undefined` | Optional | Transfer amount in JPY. Must be a positive, non-zero whole number.<br><br>**Constraints**: `>= 1` |
| `debitDate` | [`DirectDebitDebitDate \| undefined`](../../doc/models/direct-debit-debit-date.md) | Optional | Monthly debit cycle — funds are pulled on either the 14th or the 27th. |
| `calculatedDebitDate` | `string \| undefined` | Optional | The actual business day on which funds are pulled (計算された振替日), derived from the debit cycle. |
| `lock` | [`DirectDebitBankTransferLock \| undefined`](../../doc/models/direct-debit-bank-transfer-lock.md) | Optional | Whether the transfer can still be edited. Transfers are `unlocked` until the upload deadline for their debit cycle passes, after which they are `locked` and can no longer be changed or deleted. |
| `status` | [`DirectDebitBankTransferStatus \| undefined`](../../doc/models/direct-debit-bank-transfer-status.md) | Optional | Transfer state. `awaiting` until the bank reports back, then `successful` or `failed`. Results are reflected days after the debit date, not immediately. |
| `error` | [`DirectDebitBankTransferError \| null \| undefined`](../../doc/models/direct-debit-bank-transfer-error.md) | Optional | Failure reason, or null while the transfer is awaiting a result or has succeeded. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  DirectDebitBankAccountType,
  DirectDebitBankTransfer,
  DirectDebitBankTransferError,
  DirectDebitBankTransferLock,
  DirectDebitBankTransferStatus,
  DirectDebitDebitDate,
} from 'univapay-client-sdk';

const directDebitBankTransfer: DirectDebitBankTransfer = {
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
  error: DirectDebitBankTransferError.InsufficientFunds,
  createdOn: '2026-04-09T07:35:50.000Z',
  updatedOn: '2026-04-09T07:35:50.000Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

