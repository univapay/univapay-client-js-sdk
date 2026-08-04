
# Subscription Status

Subscription Status schema.

## Enumeration

`SubscriptionStatus`

## Fields

| Name |
|  --- |
| `Unverified` |
| `Unconfirmed` |
| `Canceled` |
| `Unpaid` |
| `Current` |
| `Suspended` |
| `Completed` |

## Example

```ts
import { SubscriptionStatus } from 'univapay-client-sdk';

const subscriptionStatus = SubscriptionStatus.Completed;
```

