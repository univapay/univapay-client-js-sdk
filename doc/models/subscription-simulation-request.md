
# Subscription Simulation Request

Request payload for simulating a subscription payment schedule without creating a live subscription. Specify exactly one of 'period' or 'cyclical_period' to define the billing frequency. 'installment_plan' and 'subscription_plan' are mutually exclusive — specify at most one to model a limited-cycle schedule.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionSimulationRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number` | Required | Amount to be charged in each cycle. With a `subscription_plan` or `installment_plan`, the plan's total amount. Must be a positive integer.<br><br>**Constraints**: `>= 1` |
| `currency` | `string` | Required | ISO-4217 currency code. |
| `paymentType` | [`TransactionTokenPaymentType`](../../doc/models/transaction-token-payment-type.md) | Required | Transaction Token Payment Type schema. |
| `initialAmount` | `number \| undefined` | Optional | Optional different amount for the first charge. Must be zero or greater.<br><br>**Constraints**: `>= 0` |
| `period` | [`SubscriptionSimulationPeriod \| undefined`](../../doc/models/subscription-simulation-period.md) | Optional | Billing frequency for the simulated schedule. Same values as `SubscriptionPeriod`. |
| `cyclicalPeriod` | `string \| undefined` | Optional | ISO-8601 Duration for custom frequency (e.g., P3D, P2M). Cannot be used together with 'period' — specify exactly one of the two. |
| `scheduleSettings` | [`SubscriptionScheduleSettings`](../../doc/models/subscription-schedule-settings.md) | Required | Schedule settings applied to a subscription. |
| `installmentPlan` | [`SubscriptionSimulationPlanSettings \| undefined`](../../doc/models/subscription-simulation-plan-settings.md) | Optional | Cycle-limiting plan configuration used to simulate an installment plan or a Univapay-side subscription plan. |
| `subscriptionPlan` | [`SubscriptionSimulationPlanSettings \| undefined`](../../doc/models/subscription-simulation-plan-settings.md) | Optional | Cycle-limiting plan configuration used to simulate an installment plan or a Univapay-side subscription plan. |
| `onlyDirectCurrency` | `boolean \| undefined` | Optional | Whether only direct currency processing is allowed. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionSimulationPeriod,
  SubscriptionSimulationRequest,
  TransactionTokenPaymentType,
} from 'univapay-client-sdk';

const subscriptionSimulationRequest: SubscriptionSimulationRequest = {
  amount: 1000,
  currency: 'JPY',
  paymentType: TransactionTokenPaymentType.Card,
  scheduleSettings: {
    zoneId: 'Asia/Tokyo',
  },
  period: SubscriptionSimulationPeriod.Monthly,
};
```

