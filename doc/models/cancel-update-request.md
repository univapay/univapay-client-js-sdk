
# Cancel Update Request

Request body for updating a cancel. Only `metadata` is settable by merchants. All fields are optional; omitted fields are left unchanged.

*This model accepts additional fields of type unknown.*

## Structure

`CancelUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CancelUpdateRequest } from 'univapay-client-sdk';

const cancelUpdateRequest: CancelUpdateRequest = {
  metadata: {
    orderId: '12345',
  },
};
```

