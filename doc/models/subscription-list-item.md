
# Subscription List Item

Subscription entry returned in list responses.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionListItem`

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
| `merchantName` | `string \| undefined` | Optional | Merchant display name. |
| `storeName` | `string \| undefined` | Optional | Store display name. |
| `paymentType` | `string \| undefined` | Optional | Payment method type. |
| `nextPaymentDate` | `string \| undefined` | Optional | Next payment date value. |
| `userData` | [`SubscriptionUserData \| undefined`](../../doc/models/subscription-user-data.md) | Optional | Customer-facing payment method summary data. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  PlanSettingsType,
  SubscriptionListItem,
  SubscriptionStatus,
  SubscriptionThreeDsMode,
} from 'univapay-client-sdk';

const subscriptionListItem: SubscriptionListItem = {
  id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
  storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
  transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
  amount: 1250,
  currency: 'USD',
  amountFormatted: 12.5,
  status: SubscriptionStatus.Current,
  threeDs: {
    mode: SubscriptionThreeDsMode.Normal,
    redirectEndpoint: null,
    redirectId: null,
  },
  subscriptionPlan: {
    planType: PlanSettingsType.FixedCycles,
    fixedCycles: 12,
  },
  merchantName: '管理画面ガイド',
  storeName: '管理画面ガイド_TEST店舗',
  paymentType: 'card',
  nextPaymentDate: '2024-07-26',
  userData: {
    type: 'charge',
    cardholderName: 'taro yamada',
    email: 'test@test.com',
    brand: 'visa',
  },
};
```

