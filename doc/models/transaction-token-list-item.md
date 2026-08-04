
# Transaction Token List Item

Transaction token entry returned in list responses.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenListItem`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `merchantName` | `string \| undefined` | Optional | Merchant display name. |
| `storeName` | `string \| undefined` | Optional | Store display name. |
| `email` | `string \| undefined` | Optional | Customer email address. |
| `paymentType` | `string \| undefined` | Optional | Payment method type. |
| `active` | `boolean \| undefined` | Optional | Whether the resource is active. |
| `mode` | `string \| undefined` | Optional | Processing mode for the resource. |
| `type` | `string \| undefined` | Optional | Type of the resource. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `userData` | [`TransactionTokenListItemUserData \| undefined`](../../doc/models/transaction-token-list-item-user-data.md) | Optional | Transaction Token List Item User Data schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TransactionTokenListItem } from 'univapay-client-sdk';

const transactionTokenListItem: TransactionTokenListItem = {
  id: '2fe23e45-f95d-4c95-9963-739070096443',
  storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
  merchantName: 'Test Merchant',
  storeName: 'Tokyo Store',
  email: 'user@example.com',
  paymentType: 'card',
  active: true,
  mode: 'live',
  type: 'one_time',
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  userData: {
    cardholderName: 'TARO YAMADA',
    email: 'user@example.com',
    brand: 'visa',
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

