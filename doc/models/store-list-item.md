
# Store List Item

Store row returned by store list queries.

*This model accepts additional fields of type unknown.*

## Structure

`StoreListItem`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Store identifier. |
| `name` | `string \| undefined` | Optional | Store display name. |
| `merchantName` | `string \| undefined` | Optional | Merchant display name associated with the store row. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the store was created. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { StoreListItem } from 'univapay-client-sdk';

const storeListItem: StoreListItem = {
  id: '11ef0000-0000-4000-8000-000000000022',
  name: 'Tokyo Store',
  merchantName: 'Example Merchant',
  createdOn: '2026-04-09T07:35:50.000000Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

