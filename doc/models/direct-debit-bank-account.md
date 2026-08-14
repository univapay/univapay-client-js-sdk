
# Direct Debit Bank Account

A consumer bank account registered for direct debit.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitBankAccount`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier of a direct debit bank account (銀行口座ID).<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `legacyStoreId` | `string \| undefined` | Optional | Identifier of the merchant in the legacy direct debit system.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `merchantId` | `string \| undefined` | Optional | The merchant that owns this bank account. |
| `userNumber` | `string \| undefined` | Optional | The merchant's own membership number for the consumer (会員番号). Alphanumeric.<br><br>**Constraints**: *Pattern*: `^[a-zA-Z0-9]+$` |
| `bankCode` | `string \| undefined` | Optional | Four-digit code identifying the consumer's bank (銀行コード).<br><br>**Constraints**: *Minimum Length*: `4`, *Maximum Length*: `4`, *Pattern*: `^[0-9]{4}$` |
| `bankName` | `string \| undefined` | Optional | Bank name in half-width katakana (銀行名).<br><br>**Constraints**: *Maximum Length*: `15` |
| `branchCode` | `string \| undefined` | Optional | Three-digit code identifying the bank branch (支店コード).<br><br>**Constraints**: *Minimum Length*: `3`, *Maximum Length*: `3`, *Pattern*: `^[0-9]{3}$` |
| `bankAccountType` | [`DirectDebitBankAccountType \| undefined`](../../doc/models/direct-debit-bank-account-type.md) | Optional | Deposit account type (預金種類) — `regular` (普通), `current` (当座), `savings` (貯蓄) or `others` (その他). |
| `bankAccountName` | `string \| undefined` | Optional | Account holder name (口座名義), in half-width katakana. Full-width characters are rejected by the bank.<br><br>**Constraints**: *Maximum Length*: `30`, *Pattern*: `^[A-Z0-9ｱ-ﾝﾞﾟ().\- ]{1,30}$` |
| `bankAccountNumber` | `string \| undefined` | Optional | Seven-digit account number (口座番号).<br><br>**Constraints**: *Minimum Length*: `7`, *Maximum Length*: `7`, *Pattern*: `^[0-9]{7}$` |
| `registrationOrigin` | [`DirectDebitRegistrationOrigin \| undefined`](../../doc/models/direct-debit-registration-origin.md) | Optional | Where the bank account was registered from — `merchant_console` for the merchant dashboard, `anywhere` otherwise. |
| `status` | [`DirectDebitBankAccountStatus \| undefined`](../../doc/models/direct-debit-bank-account-status.md) | Optional | Bank account state (有効・無効・登録失敗). Only an `active` account can have transfers registered against it. `registration_failed` means the bank rejected the account details. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  DirectDebitBankAccount,
  DirectDebitBankAccountStatus,
  DirectDebitBankAccountType,
  DirectDebitRegistrationOrigin,
} from 'univapay-client-sdk';

const directDebitBankAccount: DirectDebitBankAccount = {
  id: '1098116',
  legacyStoreId: '1283794',
  merchantId: '01234567-89ab-cdef-0123-456789abcdef',
  userNumber: 'SD02688328',
  bankCode: '0012',
  bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
  branchCode: '120',
  bankAccountType: DirectDebitBankAccountType.Regular,
  bankAccountName: 'ﾀﾅｶﾕﾐｺ',
  bankAccountNumber: '1234567',
  registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
  status: DirectDebitBankAccountStatus.Active,
  createdOn: '2026-04-09T07:35:50.000Z',
  updatedOn: '2026-04-09T07:35:50.000Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

