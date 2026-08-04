
# Subscription Payment List

Paginated list of subscription payments.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionPaymentList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`SubscriptionPayment[] \| undefined`](../../doc/models/subscription-payment.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionPaymentList } from 'univapay-client-sdk';

const subscriptionPaymentList: SubscriptionPaymentList = {
  items: [
    {
      id: '11e89a0a-8cee-d660-b984-3fcaaed46e7c',
      dueDate: '2018-08-21',
      zoneId: 'Asia/Tokyo',
      amount: 10000,
      currency: 'JPY',
      amountFormatted: 10000,
      isPaid: false,
      isLastPayment: false,
      createdOn: '2018-08-07T06:24:33.961256Z',
      updatedOn: '2018-08-07T06:24:33.961256Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: '11e89a0a-8cc5-2662-9460-2b14b1a601ba',
      dueDate: '2018-08-07',
      zoneId: 'Asia/Tokyo',
      amount: 1000,
      currency: 'JPY',
      amountFormatted: 1000,
      isPaid: true,
      isLastPayment: false,
      createdOn: '2018-08-07T06:24:33.646223Z',
      updatedOn: '2018-08-07T06:24:33.887760Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

