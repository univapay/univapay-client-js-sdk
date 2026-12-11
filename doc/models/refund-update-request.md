
# Refund Update Request

Request body for updating a refund. All fields are optional. Omitted fields are left unchanged.

*This model accepts additional fields of type unknown.*

## Structure

`RefundUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `message` | `string \| null \| undefined` | Optional | Update or clear the refund note. Send `null` to remove. |
| `reason` | [`RefundReasonRequest \| null \| undefined`](../../doc/models/refund-reason-request.md) | Optional | Merchant-settable refund reason, or `null` to remove it during update. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { RefundUpdateRequest } from 'univapay-client-sdk';

const refundUpdateRequest: RefundUpdateRequest = {
  metadata: {
    orderId: '12345',
  },
  message: 'Updated reason note',
};
```

