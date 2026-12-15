
# Subscription Installment Plan Response

Installment plan applied to the subscription, as returned by the API. Covers both card-network installment plans (`revolving`, `fixed_cycles`) and legacy fixed-amount installment plans (`fixed_cycle_amount`).

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionInstallmentPlanResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `planType` | [`CombinedPlanType \| undefined`](../../doc/models/combined-plan-type.md) | Optional | Plan type selector. |
| `fixedCycles` | [`CombinedInstallmentFixedCycles \| null \| undefined`](../../doc/models/combined-installment-fixed-cycles.md) | Optional | Number of installment cycles. Present when plan_type is fixed_cycles. |
| `fixedCyclesAmount` | `number \| null \| undefined` | Optional | Amount charged in each cycle for the fixed_cycle_amount plan type, in the smallest currency unit. Present when plan_type is fixed_cycle_amount. Note the plural `fixed_cycles_amount` key differs from `subscription_plan`'s singular `fixed_cycle_amount`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionInstallmentPlanResponse } from 'univapay-client-sdk';

const subscriptionInstallmentPlanResponse: SubscriptionInstallmentPlanResponse = {
};
```

