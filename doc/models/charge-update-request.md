
# Charge Update Request

Request payload for updating charge metadata.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeUpdateRequest } from 'univapay-client-sdk';

const chargeUpdateRequest: ChargeUpdateRequest = {
  metadata: {
    orderId: '12347',
  },
};
```

