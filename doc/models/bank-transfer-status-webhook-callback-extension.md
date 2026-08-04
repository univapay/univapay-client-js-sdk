
# Bank Transfer Status Webhook Callback Extension

Bank-transfer-specific webhook payload extension.

*This model accepts additional fields of type unknown.*

## Structure

`BankTransferStatusWebhookCallbackExtension`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `data` | [`BankTransferStatusData \| undefined`](../../doc/models/bank-transfer-status-data.md) | Optional | Data payload for `bank_transfer_status_updated` webhook events. Contains the bank transfer extension fields inlined alongside amount and metadata. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BankTransferPaymentStatus,
  BankTransferStatusWebhookCallbackExtension,
} from 'univapay-client-sdk';

const bankTransferStatusWebhookCallbackExtension: BankTransferStatusWebhookCallbackExtension = {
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

