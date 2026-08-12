
# Subscription Installment Plan

Configuration for credit card company side installments.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionInstallmentPlan`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `planType` | [`InstallmentPlanType \| undefined`](../../doc/models/installment-plan-type.md) | Optional | Plan type selector. |
| `fixedCycles` | [`InstallmentFixedCycles \| undefined`](../../doc/models/installment-fixed-cycles.md) | Optional | Required if plan_type is fixed_cycles. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionInstallmentPlan } from 'univapay-client-sdk';

const subscriptionInstallmentPlan: SubscriptionInstallmentPlan = {
};
```

