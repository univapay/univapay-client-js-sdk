
# Subscription Simulation Period

Billing frequency for the simulated schedule. Includes `bimonthly`, which is not offered on `SubscriptionPeriod` for live subscription creation.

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

