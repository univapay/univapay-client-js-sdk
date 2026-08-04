
# Subscription Update Next Payment

Fields that can be updated on the next scheduled payment.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionUpdateNextPayment`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `dueDate` | `string \| undefined` | Optional | Next payment date (YYYY-MM-DD).  Note: Only available for merchants permitted to edit next payment dates. |
| `amount` | `number \| undefined` | Optional | Next payment amount. Not available for limited-cycle subscriptions.  Only available for permitted merchants.  This does not change subsequent cycle amounts. |
| `terminateWithStatus` | [`SubscriptionTerminateWithStatus \| null \| undefined`](../../doc/models/subscription-terminate-with-status.md) | Optional | Schedule a status transition on a payment's due date. Set to `suspended` or `canceled` to schedule termination. Send `null` to cancel a previously scheduled transition. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionTerminateWithStatus,
  SubscriptionUpdateNextPayment,
} from 'univapay-client-sdk';

const subscriptionUpdateNextPayment: SubscriptionUpdateNextPayment = {
  dueDate: '2016-03-13T12:52:32.123Z',
  amount: 120,
  terminateWithStatus: SubscriptionTerminateWithStatus.Suspended,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

