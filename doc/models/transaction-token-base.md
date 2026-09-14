
# Transaction Token Base

Fields common to every stored transaction token, regardless of payment type. Deliberately excludes `payment_type` and `data` — each concrete payment type layers those on top with `data` pinned to its own shape; see `TransactionToken` for the discriminated union that ties them together.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenBase`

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
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TransactionTokenBase,
  TransactionTokenMode,
  TransactionTokenType,
} from 'univapay-client-sdk';

const transactionTokenBase: TransactionTokenBase = {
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

