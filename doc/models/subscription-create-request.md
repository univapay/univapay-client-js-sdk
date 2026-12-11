
# Subscription Create Request

Request payload for creating a subscription.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionCreateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `transactionTokenId` | `string` | Required | Transaction token ID authorized for recurring payments. |
| `amount` | `number` | Required | Amount to be charged in each cycle. |
| `currency` | `string` | Required | ISO-4217 currency code. |
| `initialAmount` | `number \| undefined` | Optional | Optional different amount for the first charge. |
| `period` | [`SubscriptionPeriod \| undefined`](../../doc/models/subscription-period.md) | Optional | Subscription Period schema. |
| `cyclicalPeriod` | `string \| undefined` | Optional | ISO-8601 Duration for custom frequency (e.g., P3D, P2M).  Cannot be used if 'period' is specified. |
| `scheduleSettings` | [`SubscriptionScheduleSettings \| undefined`](../../doc/models/subscription-schedule-settings.md) | Optional | Schedule settings applied to a subscription. |
| `installmentPlan` | [`SubscriptionInstallmentPlan \| undefined`](../../doc/models/subscription-installment-plan.md) | Optional | Configuration for credit card company side installments. |
| `subscriptionPlan` | [`SubscriptionPlanSettings \| undefined`](../../doc/models/subscription-plan-settings.md) | Optional | Configuration for limited-cycle subscriptions (Univapay side). |
| `firstChargeAuthorizationOnly` | `boolean \| undefined` | Optional | If true, the first charge will only be an authorization (Hold).<br><br>**Default**: `false` |
| `firstChargeCaptureAfter` | `string \| undefined` | Optional | ISO-8601 Duration for auto-capture if authorization only is true.  Allowed days: P1D to P6D. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `threeDs` | [`ChargeCreateRequestThreeDs \| undefined`](../../doc/models/charge-create-request-three-ds.md) | Optional | Charge Create Request Three Ds schema. Either supply `mode` (and optionally `redirect_endpoint`) to have Univapay run 3DS, or supply all six external-MPI fields (`authentication_value` through `transaction_status`) when 3DS authentication was already completed outside of Univapay — in that case `mode` is set to `provided` automatically and must not be sent. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionCreateRequest,
  SubscriptionPeriod,
} from 'univapay-client-sdk';

const subscriptionCreateRequest: SubscriptionCreateRequest = {
  transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
  amount: 1250,
  currency: 'USD',
  period: SubscriptionPeriod.Monthly,
};
```

