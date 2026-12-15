
# Subscription Simulation Plan Settings

Cycle-limiting plan configuration used to simulate an installment plan or a Univapay-side subscription plan.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionSimulationPlanSettings`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `planType` | [`SimulationPlanSettingsType \| undefined`](../../doc/models/simulation-plan-settings-type.md) | Optional | Plan type selector. |
| `fixedCycles` | `number \| undefined` | Optional | Number of cycles for the fixed_cycles plan. Must be greater than 1. |
| `fixedCycleAmount` | `number \| undefined` | Optional | Amount charged in each cycle for the fixed_cycle_amount plan. Must not exceed `amount`, the plan total. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionSimulationPlanSettings } from 'univapay-client-sdk';

const subscriptionSimulationPlanSettings: SubscriptionSimulationPlanSettings = {
};
```

