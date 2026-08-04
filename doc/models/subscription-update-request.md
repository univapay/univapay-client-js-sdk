
# Subscription Update Request

Request payload for updating a subscription.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `transactionTokenId` | `string \| undefined` | Optional | Transaction token ID used for the subscription.  Can be changed to update the payment method (e.g., when a card expires).  Allowed only when the status is `unconfirmed`, `unpaid`, `current`, or `suspended`. |
| `amount` | `number \| undefined` | Optional | The recurring charge amount (applied to the cycle after the next one).  Not available for limited-cycle subscriptions.  To change the immediate next payment amount, update `next_payment.amount` instead. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `status` | [`SubscriptionUpdateStatus \| undefined`](../../doc/models/subscription-update-status.md) | Optional | Update the subscription status.  `suspended`: Pause the subscription.  `unpaid`: Resume a suspended subscription. |
| `scheduleSettings` | [`SubscriptionUpdateScheduleSettings \| undefined`](../../doc/models/subscription-update-schedule-settings.md) | Optional | Schedule settings that can be updated on a subscription. |
| `nextPayment` | [`SubscriptionUpdateNextPayment \| undefined`](../../doc/models/subscription-update-next-payment.md) | Optional | Fields that can be updated on the next scheduled payment. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionTerminationMode,
  SubscriptionUpdateRequest,
  SubscriptionUpdateStatus,
} from 'univapay-client-sdk';

const subscriptionUpdateRequest: SubscriptionUpdateRequest = {
  transactionTokenId: '11ef3362-3700-c54a-9baa-6f7e6527c9d9',
  amount: 230,
  metadata: {
    orderId: '12345',
    univapayName: 'univapay-name8',
    univapayPhoneNumber: 'univapay-phone-number2',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  status: SubscriptionUpdateStatus.Suspended,
  scheduleSettings: {
    terminationMode: SubscriptionTerminationMode.OnNextPayment,
    startOn: '2016-03-13T12:52:32.123Z',
    retryInterval: 'retry_interval2',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  nextPayment: {
    dueDate: '2030-01-01',
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

