
# Transaction Token Update Request Data Phone Number

Transaction Token Update Request Data Phone Number schema.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenUpdateRequestDataPhoneNumber`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `countryCode` | `string \| undefined` | Optional | Telephone country code. |
| `localNumber` | `string \| undefined` | Optional | Local phone number. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TransactionTokenUpdateRequestDataPhoneNumber,
} from 'univapay-client-sdk';

const transactionTokenUpdateRequestDataPhoneNumber: TransactionTokenUpdateRequestDataPhoneNumber = {
  countryCode: '81',
  localNumber: '08012341234',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

