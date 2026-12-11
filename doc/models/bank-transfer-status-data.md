
# Bank Transfer Status Data

Data payload for `bank_transfer_status_updated` webhook events. Contains the bank transfer extension fields inlined alongside amount and metadata.

*This model accepts additional fields of type unknown.*

## Structure

`BankTransferStatusData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| null \| undefined` | Optional | Bank transfer charge extension ID. |
| `chargeId` | `string \| undefined` | Optional | ID of the associated charge. |
| `paymentStatus` | [`BankTransferPaymentStatus \| undefined`](../../doc/models/bank-transfer-payment-status.md) | Optional | Payment status of a bank transfer charge. |
| `latestDepositDate` | `string \| null \| undefined` | Optional | Date of the most recent deposit. |
| `createdOn` | `string \| null \| undefined` | Optional | When the bank transfer extension record was created. |
| `latestDepositAmount` | `number \| null \| undefined` | Optional | Amount of the most recent deposit in minor currency units. |
| `balance` | `number \| null \| undefined` | Optional | Current outstanding balance in minor currency units. |
| `currency` | `string \| undefined` | Optional | ISO 4217 currency code. |
| `amount` | `number \| undefined` | Optional | Total charge amount in minor currency units. |
| `amountDifference` | `number \| null \| undefined` | Optional | Difference between paid and expected amount (positive = over, negative = under). |
| `tokenMetadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `chargeMetadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BankTransferPaymentStatus,
  BankTransferStatusData,
} from 'univapay-client-sdk';

const bankTransferStatusData: BankTransferStatusData = {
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
};
```

