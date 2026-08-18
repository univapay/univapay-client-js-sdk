
# Transaction History List

Paginated list of transaction history rows. Unlike other list responses in this API, `total_hits` is only present on the first page (no `cursor` supplied) or the last page, and `next_cursor` is only present while `has_more` is `true`.

*This model accepts additional fields of type unknown.*

## Structure

`TransactionHistoryList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`TransactionHistoryItem[] \| undefined`](../../doc/models/transaction-history-item.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching resources. Present on the first page (no `cursor` supplied) or the last page; absent on intermediate pages while `has_more` is `true`. |
| `nextCursor` | `string \| undefined` | Optional | Cursor to pass as `cursor` to fetch the next page. Present only while `has_more` is `true`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TransactionHistoryChargeType,
  TransactionHistoryList,
  TransactionHistoryMode,
  TransactionHistoryPaymentType,
  TransactionHistoryRefundReason,
  TransactionHistoryRefundStatus,
  TransactionHistoryServiceProvider,
  TransactionHistoryStatus,
  TransactionHistoryType,
} from 'univapay-client-sdk';

const transactionHistoryList: TransactionHistoryList = {
  items: [
    {
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      resourceId: '11ef0000-0000-4000-8000-000000000070',
      chargeId: null,
      amount: 1000,
      currency: 'JPY',
      amountFormatted: 1000,
      type: TransactionHistoryType.Charge,
      status: TransactionHistoryStatus.Successful,
      metadata: {
        orderId: 'order_id0',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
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
      bankTransferPaymentStatus: null,
      bankTransferLatestDepositDate: null,
      mcpTokenId: null,
      chargeType: TransactionHistoryChargeType.Normal,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      resourceId: '11ef0000-0000-4000-8000-000000000010',
      chargeId: '11ef0000-0000-4000-8000-000000000070',
      amount: 500,
      currency: 'JPY',
      amountFormatted: 500,
      type: TransactionHistoryType.Refund,
      status: TransactionHistoryStatus.Successful,
      metadata: {
        orderId: 'order_id0',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      createdOn: '2024-05-01T13:00:00.000000Z',
      mode: TransactionHistoryMode.Test,
      merchantName: 'Test merchant',
      storeName: 'Test store',
      paymentType: TransactionHistoryPaymentType.Card,
      userData: {
        type: TransactionHistoryType.Refund,
        cardholderName: 'cardholder_name8',
        cardholderEmailAddress: 'cardholder_email_address0',
        cardholderPhoneNumber: 'cardholder_phone_number4',
        customerName: 'customer_name8',
        reason: TransactionHistoryRefundReason.CustomerRequest,
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      bankTransferPaymentStatus: null,
      bankTransferLatestDepositDate: null,
      mcpTokenId: null,
      chargeType: null,
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  totalHits: 2,
  nextCursor: '11ef0000-0000-4000-8000-000000000071',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

