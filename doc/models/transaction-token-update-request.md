
# Transaction Token Update Request

Request payload for updating a transaction token.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `email` | `string \| undefined` | Optional | Customer email address. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `data` | [`TransactionTokenUpdateRequestData \| undefined`](../../doc/models/transaction-token-update-request-data.md) | Optional | Transaction Token Update Request Data schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TransactionTokenUpdateRequest } from 'univapay-client-sdk';

const transactionTokenUpdateRequest: TransactionTokenUpdateRequest = {
  email: 'new_email@test.com',
  metadata: {
    orderId: '12345',
  },
  data: {
    cvv: '123',
    cardholder: 'TARO YAMADA',
    expMonth: 12,
    expYear: 2028,
  },
};
```

