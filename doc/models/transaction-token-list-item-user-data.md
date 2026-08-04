
# Transaction Token List Item User Data

Transaction Token List Item User Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenListItemUserData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `cardholderName` | `string \| undefined` | Optional | Cardholder name value. |
| `email` | `string \| undefined` | Optional | Customer email address. |
| `brand` | `string \| undefined` | Optional | Brand or network name. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TransactionTokenListItemUserData } from 'univapay-client-sdk';

const transactionTokenListItemUserData: TransactionTokenListItemUserData = {
  cardholderName: 'TARO YAMADA',
  email: 'user@example.com',
  brand: 'visa',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

