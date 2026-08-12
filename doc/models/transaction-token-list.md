
# Transaction Token List

Paginated list of transaction tokens.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionTokenList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`TransactionTokenListItem[] \| undefined`](../../doc/models/transaction-token-list-item.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching resources. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TransactionTokenList } from 'univapay-client-sdk';

const transactionTokenList: TransactionTokenList = {
  items: [
    {
      id: '2fe23e45-f95d-4c95-9963-739070096443',
      storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
      merchantName: 'Test Merchant',
      storeName: 'Tokyo Store',
      email: 'taro@example.com',
      paymentType: 'card',
      active: true,
      mode: 'live',
      type: 'recurring',
      createdOn: '2026-04-09T07:35:50Z',
      updatedOn: '2026-04-09T07:35:50Z',
      userData: {
        cardholderName: 'TARO YAMADA',
        email: 'taro@example.com',
        brand: 'brand0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: '3af34f56-a06e-4d06-aa74-84a181107554',
      storeId: '8bfa615f-a7e9-47fe-9e33-3f9c47349716',
      merchantName: 'Test Merchant',
      storeName: 'Osaka Store',
      email: 'hanako@example.com',
      paymentType: 'card',
      active: true,
      mode: 'live',
      type: 'one_time',
      createdOn: '2026-04-10T10:20:11Z',
      updatedOn: '2026-04-10T10:20:11Z',
      userData: {
        cardholderName: 'HANAKO SUZUKI',
        email: 'hanako@example.com',
        brand: 'brand0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  totalHits: 2,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

