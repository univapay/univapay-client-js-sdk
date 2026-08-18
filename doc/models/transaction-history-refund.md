
# Transaction History Refund

A single refund issued against the charge this row describes.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionHistoryRefund`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `refundId` | `string \| undefined` | Optional | Unique identifier of the refund. |
| `amount` | `number \| undefined` | Optional | Refunded amount, in the currency's minor unit. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `amountFormatted` | `number \| undefined` | Optional | Refunded amount, formatted per the currency's display scale. |
| `status` | [`TransactionHistoryRefundStatus \| undefined`](../../doc/models/transaction-history-refund-status.md) | Optional | Status of a single refund entry. |
| `reason` | [`TransactionHistoryRefundReason \| undefined`](../../doc/models/transaction-history-refund-reason.md) | Optional | Reason code for a refund. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TransactionHistoryRefund,
  TransactionHistoryRefundReason,
  TransactionHistoryRefundStatus,
} from 'univapay-client-sdk';

const transactionHistoryRefund: TransactionHistoryRefund = {
  refundId: '11ef0000-0000-4000-8000-000000000010',
  amount: 500,
  currency: 'JPY',
  amountFormatted: 500,
  status: TransactionHistoryRefundStatus.Successful,
  reason: TransactionHistoryRefundReason.CustomerRequest,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

