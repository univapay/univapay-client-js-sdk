
# Card Transaction Token

Stored transaction token resource for a `card` payment type.

*This model accepts additional fields of type unknown.*

## Structure

`CardTransactionToken`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `email` | `string \| null \| undefined` | Optional | Customer email address. |
| `active` | `boolean \| undefined` | Optional | Whether the resource is active. |
| `mode` | [`TransactionTokenMode \| undefined`](../../doc/models/transaction-token-mode.md) | Optional | Transaction Token Mode schema. |
| `type` | [`TransactionTokenType \| undefined`](../../doc/models/transaction-token-type.md) | Optional | Transaction Token Type schema. |
| `usageLimit` | `string \| null \| undefined` | Optional | Usage limit applied to the token. |
| `confirmed` | `boolean \| null \| undefined` | Optional | Whether the token has been confirmed. |
| `metadata` | [`Record<string, TransactionTokenMetadataAdditionalProperties> \| undefined`](../../doc/models/containers/transaction-token-metadata-additional-properties.md) | Optional | Alias of GenericMetadataValue, retained because this schema name is part of the published SDK surface. Do not narrow it — see GenericMetadataValue for the contract. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `lastUsedOn` | `string \| null \| undefined` | Optional | Timestamp when the token was last used. |
| `paymentType` | `string` | Required, Constant | Payment method type. Always `card` for this variant.<br><br>**Value**: `'card'` |
| `data` | [`TokenResponseCardData`](../../doc/models/token-response-card-data.md) | Required | Token Response Card Data schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CardTransactionToken,
  TokenResponseCardDataThreeDsStatus,
  TransactionTokenMode,
  TransactionTokenType,
} from 'univapay-client-sdk';

const cardTransactionToken: CardTransactionToken = {
  paymentType: 'card',
  data: {
    card: {
      cardholder: 'TARO YAMADA',
      expMonth: 12,
      expYear: 2026,
      cardBin: '424242',
      lastFour: '4242',
      brand: 'visa',
      cardType: 'credit',
      country: 'JP',
      category: 'standard',
      issuer: null,
      subBrand: 'none',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    billing: {
      line1: '1-1-1',
      line2: 'Shibakoen',
      state: 'Tokyo',
      city: 'Minato',
      country: 'JP',
      zip: '105-0011',
      phoneNumber: {
        countryCode: 81,
        localNumber: '08012341234',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    cvvAuthorize: {
      enabled: true,
      status: 'successful',
      chargeId: null,
      credentialsId: null,
      currency: 'JPY',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    cvvAuthorizeCheck: {
      status: 'successful',
      chargeId: null,
      date: '2026-04-09T07:35:50Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    threeDs: {
      enabled: true,
      status: TokenResponseCardDataThreeDsStatus.Successful,
      redirectEndpoint: null,
      redirectId: null,
      exempted: false,
      error: null,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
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
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

