
# Subscription Webhook Event

Webhook envelope for subscription lifecycle events. Fired as `subscription_created` when a subscription is created and its first payment initiated, `subscription_payment` when a scheduled payment processes successfully, `subscription_completed` when all scheduled payments complete, `subscription_failure` when a scheduled payment fails, `subscription_canceled` when a subscription is cancelled before all payments complete, and `subscription_suspended` when a subscription is paused. The `data` field contains the full Subscription object at the time of the event.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionWebhookEvent`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string` | Required | Unique ID of this webhook delivery. |
| `event` | [`SubscriptionEvent`](../../doc/models/subscription-event.md) | Required | Event type discriminator — `subscription_created`, `subscription_payment`, `subscription_completed`, `subscription_failure`, `subscription_canceled`, or `subscription_suspended`. |
| `data` | [`Subscription \| undefined`](../../doc/models/subscription.md) | Optional | The Subscription object represents a recurring payment schedule. |
| `createdOn` | `string` | Required | Timestamp when the event was fired. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeMode,
  SubscriptionEvent,
  SubscriptionPeriod,
  SubscriptionStatus,
  SubscriptionTerminationMode,
  SubscriptionWebhookEvent,
} from 'univapay-client-sdk';

const subscriptionWebhookEvent: SubscriptionWebhookEvent = {
  id: '11ef0000-0000-4000-8000-000000000001',
  event: SubscriptionEvent.SubscriptionCreated,
  createdOn: '2026-04-09T07:35:50.000000Z',
  data: {
    id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
    storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
    transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
    amount: 1250,
    currency: 'USD',
    amountFormatted: 12.5,
    scheduleSettings: {
      startOn: '2024-07-01',
      zoneId: 'Asia/Tokyo',
      preserveEndOfMonth: false,
      retryInterval: 'P7D',
      terminationMode: SubscriptionTerminationMode.OnNextPayment,
    },
    onlyDirectCurrency: false,
    firstChargeAuthorizationOnly: false,
    status: SubscriptionStatus.Current,
    metadata: {
      orderId: '12345',
    },
    mode: ChargeMode.Test,
    createdOn: '2024-06-26T01:51:28.627023Z',
    period: SubscriptionPeriod.Monthly,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

