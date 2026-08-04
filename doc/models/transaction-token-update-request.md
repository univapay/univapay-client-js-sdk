
# Transaction Token Update Request

Request payload for updating a transaction token.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `email` | `string \| undefined` | Optional | Customer email address. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `data` | [`TransactionTokenUpdateRequestData \| undefined`](../../doc/models/transaction-token-update-request-data.md) | Optional | Transaction Token Update Request Data schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TransactionTokenUpdateRequest } from 'univapay-client-sdk';

const transactionTokenUpdateRequest: TransactionTokenUpdateRequest = {
  email: 'new_email@test.com',
  metadata: {
    orderId: '12345',
    univapayName: 'univapay-name8',
    univapayPhoneNumber: 'univapay-phone-number2',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  data: {
    cvv: '123',
    cardholder: 'TARO YAMADA',
    cardNumber: 'card_number6',
    expMonth: 12,
    expYear: 2028,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

