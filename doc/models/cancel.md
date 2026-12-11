
# Cancel

Represents a cancellation request for a charge.

*This model accepts additional fields of type unknown.*

## Structure

`Cancel`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier for the cancel. |
| `chargeId` | `string \| undefined` | Optional | ID of the charge this cancel is associated with. |
| `storeId` | `string \| undefined` | Optional | ID of the store. |
| `status` | [`CancelStatus \| undefined`](../../doc/models/cancel-status.md) | Optional | Current status of the cancel operation. |
| `error` | [`PaymentError \| null \| undefined`](../../doc/models/payment-error.md) | Optional | Payment error details, or null if successful. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `mode` | [`ChargeMode \| undefined`](../../doc/models/charge-mode.md) | Optional | Charge Mode schema. |
| `reason` | [`CancelReason \| null \| undefined`](../../doc/models/cancel-reason.md) | Optional | Reason for the cancel, or `null` when none is recorded. Cancels created through the API have no reason. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the cancel was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the cancel was last updated. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  Cancel,
  CancelReason,
  CancelStatus,
  ChargeMode,
} from 'univapay-client-sdk';

const cancel: Cancel = {
  id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
  storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
  status: CancelStatus.Pending,
  error: {
    code: 301,
    message: 'Card number error.',
    detail: 'The provided card number failed validation.',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  metadata: {
    orderId: '12345',
    univapayName: 'String9',
    univapayPhoneNumber: 'String3',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  mode: ChargeMode.Live,
  reason: CancelReason.Expired,
  createdOn: '2026-04-09T07:35:50.000000Z',
  updatedOn: '2026-04-09T07:36:00.000000Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

