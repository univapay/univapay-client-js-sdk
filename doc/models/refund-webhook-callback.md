
# Refund Webhook Callback

Webhook envelope whose `data` payload is a Refund resource.

*This model accepts additional fields of type unknown.*

## Structure

`RefundWebhookCallback`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `event` | [`RefundEvent \| undefined`](../../doc/models/refund-event.md) | Optional | Event type discriminator — always `refund_finished` for this callback. |
| `id` | `string` | Required | Unique ID of this webhook delivery. |
| `createdOn` | `string` | Required | Timestamp when the event was fired. |
| `data` | [`Refund \| undefined`](../../doc/models/refund.md) | Optional | Represents a refund issued against a charge. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeMode,
  RefundEvent,
  RefundReasonResponse,
  RefundStatus,
  RefundWebhookCallback,
} from 'univapay-client-sdk';

const refundWebhookCallback: RefundWebhookCallback = {
  id: '11ef0000-0000-4000-8000-000000000001',
  createdOn: '2026-04-09T07:35:50.000000Z',
  event: RefundEvent.RefundFinished,
  data: {
    id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
    storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
    chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
    status: RefundStatus.Successful,
    amount: 1000,
    currency: 'JPY',
    amountFormatted: 1000,
    reason: RefundReasonResponse.CustomerRequest,
    message: 'Customer returned item',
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

