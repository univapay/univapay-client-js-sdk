
# Transaction History Item

A single charge or refund row in the merchant's transaction history.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionHistoryItem`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `resourceId` | `string \| undefined` | Optional | ID of the underlying resource — a charge ID for charge rows, a refund ID for refund rows. |
| `chargeId` | `string \| null \| undefined` | Optional | ID of the originating charge. `null` for charge rows; set for refund rows. |
| `amount` | `number \| undefined` | Optional | Amount, in the currency's minor unit. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `amountFormatted` | `number \| undefined` | Optional | Amount, formatted per the currency's display scale. |
| `type` | [`TransactionHistoryType \| undefined`](../../doc/models/transaction-history-type.md) | Optional | Whether this row represents a charge or a refund. |
| `status` | [`TransactionHistoryStatus \| undefined`](../../doc/models/transaction-history-status.md) | Optional | Status of the underlying resource. Charge rows use the full set of values; refund rows only ever report `pending`, `successful`, `failed`, or `error`. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the underlying resource was created. |
| `mode` | [`TransactionHistoryMode \| undefined`](../../doc/models/transaction-history-mode.md) | Optional | Environment mode: `live` and `test` reflect the credential used to authenticate, while `live_test` is reserved for privileged callers testing against live-mode data. |
| `merchantName` | `string \| undefined` | Optional | Merchant display name. |
| `storeName` | `string \| undefined` | Optional | Store display name. |
| `paymentType` | [`TransactionHistoryPaymentType \| undefined`](../../doc/models/transaction-history-payment-type.md) | Optional | The payment method used for the underlying charge. |
| `userData` | [`TransactionHistoryUserData \| undefined`](../../doc/models/transaction-history-user-data.md) | Optional | Payment-type-specific details for this row. This is a single flat object covering every payment type — the fields actually populated depend on `payment_type` (documented per field below). Fields not applicable to a given payment type are omitted. |
| `bankTransferPaymentStatus` | [`BankTransferPaymentStatus \| null \| undefined`](../../doc/models/bank-transfer-payment-status.md) | Optional | Bank transfer payment status, or `null` when not applicable. |
| `bankTransferLatestDepositDate` | `string \| null \| undefined` | Optional | Timestamp of the most recent deposit matched against a bank transfer charge. `null` when not applicable. |
| `mcpTokenId` | `string \| null \| undefined` | Optional | ID of the multi-currency-pricing token used, when applicable. `null` when not applicable. |
| `chargeType` | [`TransactionHistoryChargeType \| null \| undefined`](../../doc/models/transaction-history-charge-type.md) | Optional | Charge type, or `null` when not applicable. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BankTransferPaymentStatus,
  TransactionHistoryChargeType,
  TransactionHistoryItem,
  TransactionHistoryMode,
  TransactionHistoryPaymentType,
  TransactionHistoryRefundStatus,
  TransactionHistoryServiceProvider,
  TransactionHistoryStatus,
  TransactionHistoryType,
} from 'univapay-client-sdk';

const transactionHistoryItem: TransactionHistoryItem = {
  storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
  resourceId: '11ef0000-0000-4000-8000-000000000070',
  chargeId: '000017d4-0000-0000-0000-000000000000',
  amount: 1000,
  currency: 'JPY',
  amountFormatted: 1000,
  type: TransactionHistoryType.Charge,
  status: TransactionHistoryStatus.Successful,
  metadata: {
    orderId: '12345',
    univapayName: 'String9',
    univapayPhoneNumber: 'String3',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  createdOn: '2024-05-01T12:34:56.789Z',
  mode: TransactionHistoryMode.Test,
  merchantName: 'Test merchant',
  storeName: 'Test store',
  paymentType: TransactionHistoryPaymentType.Card,
  userData: {
    type: TransactionHistoryType.Charge,
    cardholderName: 'Some Guy',
    cardholderEmailAddress: 'test4@univapay.com',
    cardholderPhoneNumber: 'cardholder_phone_number4',
    customerName: 'customer_name8',
    brand: 'visa',
    gateway: 'test',
    serviceProvider: TransactionHistoryServiceProvider.Credit,
    refunds: [
      {
        refundId: '11ef0000-0000-4000-8000-000000000010',
        amount: 500,
        currency: 'JPY',
        amountFormatted: 500,
        status: TransactionHistoryRefundStatus.Successful,
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      }
    ],
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  bankTransferPaymentStatus: BankTransferPaymentStatus.Exact,
  chargeType: TransactionHistoryChargeType.Normal,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

