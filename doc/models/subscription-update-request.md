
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
| `period` | [`SubscriptionPeriod \| undefined`](../../doc/models/subscription-period.md) | Optional | Subscription Period schema. |
| `cyclicalPeriod` | `string \| undefined` | Optional | ISO-8601 Duration for custom frequency (e.g., P3D, P2M). Cannot be used together with `period`. Only allowed before the subscription's first payment has been paid. |
| `initialAmount` | `number \| undefined` | Optional | Different amount for the first charge. Only allowed while the subscription status is still editable (before it has started) and requires the App Token Secret. |
| `subscriptionPlan` | [`SubscriptionPlanSettings \| undefined`](../../doc/models/subscription-plan-settings.md) | Optional | Configuration for limited-cycle subscriptions (Univapay side). |
| `installmentPlan` | [`SubscriptionInstallmentPlan \| undefined`](../../doc/models/subscription-installment-plan.md) | Optional | Configuration for credit card company side installments. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `status` | [`SubscriptionUpdateStatus \| undefined`](../../doc/models/subscription-update-status.md) | Optional | Update the subscription status.  `suspended`: Pause the subscription.  `unpaid`: Resume a suspended subscription. |
| `scheduleSettings` | [`SubscriptionUpdateScheduleSettings \| undefined`](../../doc/models/subscription-update-schedule-settings.md) | Optional | Schedule settings that can be updated on a subscription. |
| `nextPayment` | [`SubscriptionUpdateNextPayment \| undefined`](../../doc/models/subscription-update-next-payment.md) | Optional | Fields that can be updated on the next scheduled payment. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionTerminationMode,
  SubscriptionUpdateRequest,
} from 'univapay-client-sdk';

const subscriptionUpdateRequest: SubscriptionUpdateRequest = {
  transactionTokenId: '11ef3362-3700-c54a-9baa-6f7e6527c9d9',
  metadata: {
    orderId: '12345',
  },
  scheduleSettings: {
    terminationMode: SubscriptionTerminationMode.OnNextPayment,
  },
  nextPayment: {
    dueDate: '2030-01-01',
  },
};
```

