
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
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `mode` | [`ChargeMode \| undefined`](../../doc/models/charge-mode.md) | Optional | Charge Mode schema. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `period` | [`SubscriptionPeriod \| undefined`](../../doc/models/subscription-period.md) | Optional | Subscription Period schema. |
| `nextPayment` | [`SubscriptionNextPayment \| undefined`](../../doc/models/subscription-next-payment.md) | Optional | Next scheduled payment details for a subscription. |
| `merchantName` | `string \| undefined` | Optional | Merchant display name. |
| `storeName` | `string \| undefined` | Optional | Store display name. |
| `paymentType` | `string \| undefined` | Optional | Payment method type. |
| `nextPaymentDate` | `string \| undefined` | Optional | Next payment date value. |
| `userData` | [`SubscriptionUserData \| undefined`](../../doc/models/subscription-user-data.md) | Optional | Customer-facing payment method summary data. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionListItem,
  SubscriptionStatus,
} from 'univapay-client-sdk';

const subscriptionListItem: SubscriptionListItem = {
  id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
  storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
  transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
  amount: 1250,
  currency: 'USD',
  amountFormatted: 12.5,
  status: SubscriptionStatus.Current,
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
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

