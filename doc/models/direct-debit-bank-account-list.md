
# Direct Debit Bank Account List

Paginated list of direct debit bank accounts.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitBankAccountList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`DirectDebitBankAccount[] \| undefined`](../../doc/models/direct-debit-bank-account.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  DirectDebitBankAccountList,
  DirectDebitBankAccountStatus,
  DirectDebitBankAccountType,
  DirectDebitRegistrationOrigin,
} from 'univapay-client-sdk';

const directDebitBankAccountList: DirectDebitBankAccountList = {
  items: [
    {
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
    },
    {
      id: '1098117',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      userNumber: 'SD02688329',
      bankCode: '0009',
      bankName: 'ﾐﾂｲｽﾐﾄﾓ',
      branchCode: '221',
      bankAccountType: DirectDebitBankAccountType.Current,
      bankAccountName: 'ｽｽﾞｷﾀﾛｳ',
      bankAccountNumber: '7654321',
      registrationOrigin: DirectDebitRegistrationOrigin.Anywhere,
      status: DirectDebitBankAccountStatus.Inactive,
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

