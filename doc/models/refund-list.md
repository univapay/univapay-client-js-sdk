
# Refund List

Paginated list of refunds.

*This model accepts additional fields of type unknown.*

## Structure

`RefundList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`Refund[] \| undefined`](../../doc/models/refund.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching resources. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeMode,
  RefundList,
  RefundReasonResponse,
  RefundStatus,
} from 'univapay-client-sdk';

const refundList: RefundList = {
  items: [
    {
      id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      status: RefundStatus.Successful,
      amount: 1000,
      currency: 'JPY',
      amountFormatted: 1000,
      reason: RefundReasonResponse.CustomerRequest,
      message: 'Customer returned item',
      error: {
        code: 24,
        message: 'message4',
        detail: 'detail0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      metadata: {
        orderId: 'order_id0',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-09T07:35:50.000000Z',
      updatedOn: '2026-04-09T07:36:00.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: 'c5e0afb0-dac4-5f87-b36e-c72f8f5932c7',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      chargeId: '7fac5f6d-7a1b-51e4-b5f2-1f2ad6f95fa9',
      status: RefundStatus.Pending,
      amount: 2500,
      currency: 'JPY',
      amountFormatted: 2500,
      reason: RefundReasonResponse.Duplicate,
      message: 'Duplicate charge',
      error: {
        code: 24,
        message: 'message4',
        detail: 'detail0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      metadata: {
        orderId: 'ORD-1002',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-10T10:00:00.000000Z',
      updatedOn: '2026-04-10T10:00:05.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  totalHits: 2,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

