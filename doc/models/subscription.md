
# Subscription

The Subscription object represents a recurring payment schedule.

*This model accepts additional fields of type unknown.*

## Structure

`Subscription`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `transactionTokenId` | `string \| undefined` | Optional | Transaction token identifier. |
| `amount` | `number \| undefined` | Optional | Amount in the smallest currency unit. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `amountFormatted` | `number \| undefined` | Optional | Amount formatted for display. |
| `initialAmount` | `number \| null \| undefined` | Optional | Initial amount in the smallest currency unit. |
| `initialAmountFormatted` | `number \| null \| undefined` | Optional | Initial amount formatted for display. |
| `subsequentCyclesStart` | `string \| null \| undefined` | Optional | Timestamp when recurring cycles begin. |
| `scheduleSettings` | [`SubscriptionScheduleSettings \| undefined`](../../doc/models/subscription-schedule-settings.md) | Optional | Schedule settings applied to a subscription. |
| `onlyDirectCurrency` | `boolean \| undefined` | Optional | Whether only direct currency processing is allowed. |
| `firstChargeCaptureAfter` | `string \| null \| undefined` | Optional | ISO-8601 Duration (e.g., P3D). |
| `firstChargeAuthorizationOnly` | `boolean \| undefined` | Optional | Whether the first charge is authorization-only. |
| `status` | [`SubscriptionStatus \| undefined`](../../doc/models/subscription-status.md) | Optional | Subscription Status schema. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `mode` | [`ChargeMode \| undefined`](../../doc/models/charge-mode.md) | Optional | Charge Mode schema. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `threeDs` | [`SubscriptionThreeDs \| undefined`](../../doc/models/subscription-three-ds.md) | Optional | 3-D Secure configuration and redirect details applied to the subscription's payments. |
| `period` | [`SubscriptionPeriod \| undefined`](../../doc/models/subscription-period.md) | Optional | Subscription Period schema. |
| `cyclicalPeriod` | `string \| null \| undefined` | Optional | ISO-8601 Duration for a custom billing frequency (e.g., P3D, P1M), returned instead of `period` when the subscription uses a custom cycle length rather than one of the fixed period presets. Mutually exclusive with `period` — exactly one of the two is present. |
| `nextPayment` | [`SubscriptionNextPayment \| undefined`](../../doc/models/subscription-next-payment.md) | Optional | Next scheduled payment details for a subscription. |
| `cyclesLeft` | `number \| null \| undefined` | Optional | Number of remaining billing cycles before the subscription completes. Only present for cycle-limited plans (`subscription_plan` or `installment_plan`); `null` for indefinite subscriptions.<br><br>**Constraints**: `>= 0` |
| `subscriptionPlan` | [`SubscriptionPlanSettings \| undefined`](../../doc/models/subscription-plan-settings.md) | Optional | Configuration for limited-cycle subscriptions (Univapay side). |
| `installmentPlan` | [`SubscriptionInstallmentPlanResponse \| undefined`](../../doc/models/subscription-installment-plan-response.md) | Optional | Installment plan applied to the subscription, as returned by the API. Covers both card-network installment plans (`revolving`, `fixed_cycles`) and legacy fixed-amount installment plans (`fixed_cycle_amount`). |
| `chargeId` | `string \| null \| undefined` | Optional | Identifier of the charge associated with the subscription's installment plan. Only present when `installment_plan` is set. |
| `amountLeft` | `number \| null \| undefined` | Optional | Remaining amount to be charged over the life of the plan, in the smallest currency unit. Only present for cycle-limited plans.<br><br>**Constraints**: `>= 0` |
| `amountLeftFormatted` | `number \| null \| undefined` | Optional | `amount_left` formatted for display. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeMode,
  CombinedInstallmentFixedCycles,
  CombinedPlanType,
  PlanSettingsType,
  Subscription,
  SubscriptionPeriod,
  SubscriptionStatus,
  SubscriptionTerminationMode,
  SubscriptionThreeDsMode,
} from 'univapay-client-sdk';

const subscription: Subscription = {
  id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
  storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
  transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
  amount: 1250,
  currency: 'USD',
  amountFormatted: 12.5,
  scheduleSettings: {
    startOn: '2016-03-13T12:52:32.123Z',
    zoneId: 'zone_id8',
    preserveEndOfMonth: false,
    retryInterval: 'retry_interval2',
    terminationMode: SubscriptionTerminationMode.Immediate,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  onlyDirectCurrency: false,
  firstChargeAuthorizationOnly: false,
  status: SubscriptionStatus.Current,
  metadata: {
    orderId: '12345',
    univapayName: 'String9',
    univapayPhoneNumber: 'String3',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  mode: ChargeMode.Live,
  createdOn: '2024-06-26T01:51:28.627023Z',
  threeDs: {
    mode: SubscriptionThreeDsMode.Normal,
    redirectEndpoint: 'redirect_endpoint8',
    redirectId: '000023a4-0000-0000-0000-000000000000',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  period: SubscriptionPeriod.Monthly,
  nextPayment: {
    id: '00000110-0000-0000-0000-000000000000',
    dueDate: '2016-03-13T12:52:32.123Z',
    zoneId: 'zone_id8',
    amount: 126,
    currency: 'currency8',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  subscriptionPlan: {
    planType: PlanSettingsType.FixedCycles,
    fixedCycles: 46,
    fixedCycleAmount: 112,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  installmentPlan: {
    planType: CombinedPlanType.FixedCycles,
    fixedCycles: CombinedInstallmentFixedCycles.Cycles12,
    fixedCyclesAmount: 198,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

