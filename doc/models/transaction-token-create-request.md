
# Transaction Token Create Request

Request payload for creating a transaction token, which represents a payment method to charge against.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenCreateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paymentType` | [`TransactionTokenCreateRequestPaymentType`](../../doc/models/transaction-token-create-request-payment-type.md) | Required | Transaction Token Create Request Payment Type schema. |
| `type` | [`TransactionTokenCreateRequestType`](../../doc/models/transaction-token-create-request-type.md) | Required | Transaction Token Create Request Type schema. |
| `email` | `string \| undefined` | Optional | Customer email address. |
| `usageLimit` | `string \| undefined` | Optional | Usage limit applied to the token. |
| `ipAddress` | `string \| undefined` | Optional | Consumer's IPv4 address. **Required** when `data.brand` is `we_chat_online` and `data.call_method` is `web` or `http_get`. |
| `metadata` | [`TransactionTokenCreateRequestMetadata \| undefined`](../../doc/models/transaction-token-create-request-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `data` | [`TransactionTokenCreateRequestData`](../../doc/models/containers/transaction-token-create-request-data.md) | Required | Transaction Token Create Request Data schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TransactionTokenCreateRequest,
  TransactionTokenCreateRequestPaymentType,
  TransactionTokenCreateRequestType,
} from 'univapay-client-sdk';

const transactionTokenCreateRequest: TransactionTokenCreateRequest = {
  paymentType: TransactionTokenCreateRequestPaymentType.Card,
  type: TransactionTokenCreateRequestType.OneTime,
  data: {
    cardNumber: '4242424242424242',
    expMonth: '12',
    expYear: '2026',
    cardholder: 'cardholder4',
    cvv: 'cvv6',
    line1: 'line10',
    line2: 'line22',
    state: 'state6',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  email: 'user@example.com',
  usageLimit: 'daily',
  ipAddress: '198.51.100.14',
  metadata: {
    univapayReferenceId: 'ref-998877',
    univapayCustomerId: '0fd29949-07d5-4a91-8eaf-fbce0897d944',
    univapayName: 'univapay-name8',
    univapayPhoneNumber: 'univapay-phone-number2',
    additionalProperties: {
      'exampleAdditionalProperty': 'String8'
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

