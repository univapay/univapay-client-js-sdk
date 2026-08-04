
# Bank Transfer Status Webhook Callback

Webhook envelope whose `data` payload is a BankTransferStatusData resource.

*This model accepts additional fields of type unknown.*

## Structure

`BankTransferStatusWebhookCallback`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `event` | [`BankTransferEvent \| undefined`](../../doc/models/bank-transfer-event.md) | Optional | Event type discriminator — always `bank_transfer_status_updated` for this callback. |
| `id` | `string` | Required | Unique ID of this webhook delivery. |
| `createdOn` | `string` | Required | Timestamp when the event was fired. |
| `data` | [`BankTransferStatusData \| undefined`](../../doc/models/bank-transfer-status-data.md) | Optional | Data payload for `bank_transfer_status_updated` webhook events. Contains the bank transfer extension fields inlined alongside amount and metadata. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BankTransferEvent,
  BankTransferPaymentStatus,
  BankTransferStatusWebhookCallback,
} from 'univapay-client-sdk';

const bankTransferStatusWebhookCallback: BankTransferStatusWebhookCallback = {
  id: '11ef0000-0000-4000-8000-000000000001',
  createdOn: '2026-04-09T07:35:50.000000Z',
  event: BankTransferEvent.BankTransferStatusUpdated,
  data: {
    id: '11ef0000-0000-4000-8000-000000000002',
    chargeId: '11ef0000-0000-4000-8000-000000000001',
    paymentStatus: BankTransferPaymentStatus.Exact,
    latestDepositDate: '2026-04-09T07:35:50.000000Z',
    createdOn: '2026-04-09T07:35:50.000000Z',
    latestDepositAmount: 1000,
    balance: 0,
    currency: 'JPY',
    amount: 1000,
    amountDifference: 0,
    tokenMetadata: {
      orderId: '12345',
    },
    chargeMetadata: {
      orderId: 'order_12345',
    },
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

