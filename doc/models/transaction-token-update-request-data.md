
# Transaction Token Update Request Data

Transaction Token Update Request Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenUpdateRequestData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `cvv` | `string \| undefined` | Optional | Update if RECURRING_USAGE_REQUIRES_CVV error occurs. |
| `cardholder` | `string \| undefined` | Optional | Cardholder name. |
| `line1` | `string \| undefined` | Optional | Primary street address line. |
| `line2` | `string \| undefined` | Optional | Secondary street address line. |
| `state` | `string \| undefined` | Optional | State or prefecture. |
| `city` | `string \| undefined` | Optional | City or locality. |
| `country` | `string \| undefined` | Optional | Country code. |
| `zip` | `string \| undefined` | Optional | Postal code. |
| `phoneNumber` | [`TransactionTokenUpdateRequestDataPhoneNumber \| undefined`](../../doc/models/transaction-token-update-request-data-phone-number.md) | Optional | Transaction Token Update Request Data Phone Number schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TransactionTokenUpdateRequestData } from 'univapay-client-sdk';

const transactionTokenUpdateRequestData: TransactionTokenUpdateRequestData = {
  cvv: '123',
  cardholder: 'TARO YAMADA',
  line1: '1-1-1',
  line2: 'Shibakoen',
  state: 'Tokyo',
  city: 'Minato',
  country: 'JP',
  zip: '105-0011',
  phoneNumber: {
    countryCode: '81',
    localNumber: '08012341234',
  },
};
```

