
# Subscription Plan Settings

Configuration for limited-cycle subscriptions (Univapay side).

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionPlanSettings`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `planType` | [`PlanSettingsType \| undefined`](../../doc/models/plan-settings-type.md) | Optional | Plan type selector. |
| `fixedCycles` | `number \| undefined` | Optional | Number of cycles for fixed_cycles plan. |
| `fixedCycleAmount` | `number \| undefined` | Optional | Total target amount for fixed_cycle_amount plan. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionPlanSettings } from 'univapay-client-sdk';

const subscriptionPlanSettings: SubscriptionPlanSettings = {
};
```

