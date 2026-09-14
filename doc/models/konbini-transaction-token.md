
# Konbini Transaction Token

Stored transaction token resource for a `konbini` payment type.

*This model accepts additional fields of type unknown.*

## Structure

`KonbiniTransactionToken`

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
| `paymentType` | `string` | Required, Constant | Payment method type. Always `konbini` for this variant.<br><br>**Value**: `'konbini'` |
| `data` | [`TokenResponseKonbiniData`](../../doc/models/token-response-konbini-data.md) | Required | Token Response Konbini Data schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BaseKonbiniDataConvenienceStore,
  KonbiniTransactionToken,
  TransactionTokenMode,
  TransactionTokenType,
} from 'univapay-client-sdk';

const konbiniTransactionToken: KonbiniTransactionToken = {
  paymentType: 'konbini',
  data: {
    customerName: 'Taro Yamada',
    convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
    expirationPeriod: 'P7D',
    expirationTimeShift: null,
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

