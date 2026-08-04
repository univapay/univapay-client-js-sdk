
# Cancel Webhook Callback

Webhook envelope whose `data` payload is a Cancel resource.

*This model accepts additional fields of type unknown.*

## Structure

`CancelWebhookCallback`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `event` | [`CancelEvent \| undefined`](../../doc/models/cancel-event.md) | Optional | Event type discriminator — always `cancel_finished` for this callback. |
| `id` | `string` | Required | Unique ID of this webhook delivery. |
| `createdOn` | `string` | Required | Timestamp when the event was fired. |
| `data` | [`Cancel \| undefined`](../../doc/models/cancel.md) | Optional | Represents a cancellation request for a charge. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CancelEvent,
  CancelStatus,
  CancelWebhookCallback,
  ChargeMode,
} from 'univapay-client-sdk';

const cancelWebhookCallback: CancelWebhookCallback = {
  id: '11ef0000-0000-4000-8000-000000000001',
  createdOn: '2026-04-09T07:35:50.000000Z',
  event: CancelEvent.CancelFinished,
  data: {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
    storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
    status: CancelStatus.Successful,
    error: null,
    metadata: {
      orderId: 'order_12345',
    },
    mode: ChargeMode.Live,
    createdOn: '2026-04-09T07:35:50.000000Z',
    updatedOn: '2026-04-09T07:36:00.000000Z',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

