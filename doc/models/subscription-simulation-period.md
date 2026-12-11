
# Subscription Simulation Period

Billing frequency for the simulated schedule. Same values as `SubscriptionPeriod`.

## Enumeration

`SubscriptionSimulationPeriod`

## Fields

| Name |
|  --- |
| `Daily` |
| `Weekly` |
| `Biweekly` |
| `Monthly` |
| `Bimonthly` |
| `Quarterly` |
| `Semiannually` |
| `Annually` |

## Example

```ts
import { SubscriptionSimulationPeriod } from 'univapay-client-sdk';

const subscriptionSimulationPeriod = SubscriptionSimulationPeriod.Biweekly;
```

