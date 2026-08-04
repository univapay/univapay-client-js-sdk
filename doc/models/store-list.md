
# Store List

Paginated store search result.

*This model accepts additional fields of type unknown.*

## Structure

`StoreList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`StoreListItem[] \| undefined`](../../doc/models/store-list-item.md) | Optional | Store rows matching the current filter set. |
| `hasMore` | `boolean \| undefined` | Optional | Whether another page is available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching stores when available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { StoreList } from 'univapay-client-sdk';

const storeList: StoreList = {
  items: [
    {
      id: '11ef0000-0000-4000-8000-000000000022',
      name: 'Tokyo Store',
      merchantName: 'Example Merchant',
      createdOn: '2026-04-09T07:35:50.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: '11ef0000-0000-4000-8000-000000000023',
      name: 'Osaka Store',
      merchantName: 'Example Merchant',
      createdOn: '2026-04-10T09:12:30.000000Z',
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

