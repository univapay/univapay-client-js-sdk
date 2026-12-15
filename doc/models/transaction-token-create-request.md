
# Transaction Token Create Request

Request payload for creating a transaction token, which represents a payment method to charge against.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenCreateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paymentType` | [`TransactionTokenCreateRequestPaymentType`](../../doc/models/transaction-token-create-request-payment-type.md) | Required | Transaction Token Create Request Payment Type schema. |
| `type` | [`TransactionTokenCreateRequestType`](../../doc/models/transaction-token-create-request-type.md) | Required | Token type to create. The allowed values depend on `payment_type`: `card` accepts all three types; `bank_transfer` accepts `one_time` and `recurring`; `konbini` and `online` accept `one_time`. Other combinations are rejected with `INVALID_TOKEN_TYPE` on the `type` field. |
| `email` | `string \| undefined` | Optional | Customer email address. Required when `payment_type` is `card`, `konbini` or `bank_transfer`. |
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
    cardholder: 'TARO YAMADA',
    cardNumber: '4242424242424242',
    expMonth: '12',
    expYear: '2026',
    cvv: '123',
    line1: 'line10',
    line2: 'line22',
    state: 'state6',
    city: 'city2',
    country: 'country2',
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

