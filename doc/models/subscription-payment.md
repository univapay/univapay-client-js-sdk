
# Subscription Payment

Represents a single scheduled or historical payment for a subscription.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionPayment`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `dueDate` | `string \| undefined` | Optional | Scheduled due date. |
| `zoneId` | `string \| undefined` | Optional | IANA Timezone ID. |
| `amount` | `number \| undefined` | Optional | Amount in the smallest currency unit. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `amountFormatted` | `number \| undefined` | Optional | Amount formatted for display. |
| `isPaid` | `boolean \| undefined` | Optional | Indicates whether this specific payment cycle has been successfully charged. |
| `isLastPayment` | `boolean \| undefined` | Optional | Indicates if this is the final payment in a limited-cycle subscription. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionPayment } from 'univapay-client-sdk';

const subscriptionPayment: SubscriptionPayment = {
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
};
```

