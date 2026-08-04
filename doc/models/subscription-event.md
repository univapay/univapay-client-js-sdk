
# Subscription Event

Event type discriminator — `subscription_created`, `subscription_payment`, `subscription_completed`, `subscription_failure`, `subscription_canceled`, or `subscription_suspended`.

## Enumeration

`SubscriptionEvent`

## Fields

| Name |
|  --- |
| `SubscriptionCreated` |
| `SubscriptionPayment` |
| `SubscriptionCompleted` |
| `SubscriptionFailure` |
| `SubscriptionCanceled` |
| `SubscriptionSuspended` |

## Example

```ts
import { SubscriptionEvent } from 'univapay-client-sdk';

const subscriptionEvent = SubscriptionEvent.SubscriptionCanceled;
```

