
# Refund Update Request

Request body for updating a refund. All fields are optional. Omitted fields are left unchanged.

*This model accepts additional fields of type unknown.*

## Structure

`RefundUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `message` | `string \| null \| undefined` | Optional | Update or clear the refund note. Send `null` to remove. |
| `reason` | [`RefundReasonRequest \| null \| undefined`](../../doc/models/refund-reason-request.md) | Optional | Merchant-settable refund reason, or `null` to remove it during update. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  RefundReasonRequest,
  RefundUpdateRequest,
} from 'univapay-client-sdk';

const refundUpdateRequest: RefundUpdateRequest = {
  metadata: {
    orderId: '12345',
    univapayName: 'univapay-name8',
    univapayPhoneNumber: 'univapay-phone-number2',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  message: 'Updated reason note',
  reason: RefundReasonRequest.Duplicate,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

