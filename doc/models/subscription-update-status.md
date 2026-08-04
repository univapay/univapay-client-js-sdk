
# Subscription Update Status

Update the subscription status.  `suspended`: Pause the subscription.  `unpaid`: Resume a suspended subscription.

## Enumeration

`SubscriptionUpdateStatus`

## Fields

| Name |
|  --- |
| `Suspended` |
| `Unpaid` |

## Example

```ts
import { SubscriptionUpdateStatus } from 'univapay-client-sdk';

const subscriptionUpdateStatus = SubscriptionUpdateStatus.Suspended;
```

