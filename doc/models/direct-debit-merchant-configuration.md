
# Direct Debit Merchant Configuration

The merchant's effective direct debit configuration.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitMerchantConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `legacyId` | `string \| undefined` | Optional | Identifier of the merchant in the legacy direct debit system.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `enabled` | `boolean \| undefined` | Optional | Whether direct debit is enabled for this merchant. |
| `debitDate` | [`DirectDebitDebitDate \| undefined`](../../doc/models/direct-debit-debit-date.md) | Optional | Monthly debit cycle — funds are pulled on either the 14th or the 27th. |
| `consignorCode` | `string \| undefined` | Optional | Consignor code (委託者コード) assigned by the collecting bank.<br><br>**Constraints**: *Minimum Length*: `6`, *Maximum Length*: `6`, *Pattern*: `^[0-9]{6}$` |
| `classifier` | `string \| undefined` | Optional | Transfer classification code (区分) agreed with the collecting bank.<br><br>**Constraints**: *Minimum Length*: `2`, *Maximum Length*: `2`, *Pattern*: `^[0-9]{2}$` |
| `signature` | `string \| undefined` | Optional | Name printed on the consumer's bank statement (印字名), in half-width katakana. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  DirectDebitDebitDate,
  DirectDebitMerchantConfiguration,
} from 'univapay-client-sdk';

const directDebitMerchantConfiguration: DirectDebitMerchantConfiguration = {
  legacyId: '1283794',
  enabled: true,
  debitDate: DirectDebitDebitDate.Fourteen,
  consignorCode: '135456',
  classifier: '99',
  signature: 'モモサン',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

