
# Transaction Token

Stored transaction token resource.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionToken`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `email` | `string \| null \| undefined` | Optional | Customer email address. |
| `paymentType` | [`TransactionTokenPaymentType \| undefined`](../../doc/models/transaction-token-payment-type.md) | Optional | Transaction Token Payment Type schema. |
| `active` | `boolean \| undefined` | Optional | Whether the resource is active. |
| `mode` | [`TransactionTokenMode \| undefined`](../../doc/models/transaction-token-mode.md) | Optional | Transaction Token Mode schema. |
| `type` | [`TransactionTokenType \| undefined`](../../doc/models/transaction-token-type.md) | Optional | Transaction Token Type schema. |
| `usageLimit` | `string \| null \| undefined` | Optional | Usage limit applied to the token. |
| `confirmed` | `boolean \| null \| undefined` | Optional | Whether the token has been confirmed. |
| `metadata` | [`Record<string, TransactionTokenMetadataAdditionalProperties> \| undefined`](../../doc/models/containers/transaction-token-metadata-additional-properties.md) | Optional | Transaction Token Metadata Additional Properties schema. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `lastUsedOn` | `string \| null \| undefined` | Optional | Timestamp when the token was last used. |
| `data` | [`TransactionTokenData \| undefined`](../../doc/models/containers/transaction-token-data.md) | Optional | Transaction token data payload. The actual structure depends on `payment_type` — card, konbini, online (QR / 3DS), or bank transfer. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TransactionToken,
  TransactionTokenMode,
  TransactionTokenPaymentType,
  TransactionTokenType,
} from 'univapay-client-sdk';

const transactionToken: TransactionToken = {
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  paymentType: TransactionTokenPaymentType.Card,
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
  data: {
    card: {
      cardholder: 'TARO YAMADA',
      expMonth: 12,
      expYear: 2026,
      cardBin: 'card_bin0',
      lastFour: '4242',
      brand: 'visa',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    billing: {},
    cvvAuthorize: {},
    cvvAuthorizeCheck: {},
    threeDs: {},
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

