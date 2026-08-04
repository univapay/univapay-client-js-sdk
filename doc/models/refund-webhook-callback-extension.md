
# Refund Webhook Callback Extension

Refund-specific webhook payload extension.

*This model accepts additional fields of type unknown.*

## Structure

`RefundWebhookCallbackExtension`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `data` | [`Refund \| undefined`](../../doc/models/refund.md) | Optional | Represents a refund issued against a charge. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeMode,
  RefundReasonResponse,
  RefundStatus,
  RefundWebhookCallbackExtension,
} from 'univapay-client-sdk';

const refundWebhookCallbackExtension: RefundWebhookCallbackExtension = {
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

