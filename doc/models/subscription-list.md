
# Subscription List

Paginated list of subscriptions.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`SubscriptionListItem[] \| undefined`](../../doc/models/subscription-list-item.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching resources. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CombinedPlanType,
  PlanSettingsType,
  SubscriptionList,
  SubscriptionStatus,
  SubscriptionThreeDsMode,
} from 'univapay-client-sdk';

const subscriptionList: SubscriptionList = {
  items: [
    {
      id: '11ef3410-aaaa-4bcd-8e1f-1a2b3c4d5e60',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef3413-dddd-4ef0-b142-4d5e6f809193',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      status: SubscriptionStatus.Current,
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      subscriptionPlan: {
        planType: PlanSettingsType.FixedCycles,
        fixedCycles: 12,
        fixedCycleAmount: 112,
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      merchantName: '管理画面ガイド',
      storeName: '管理画面ガイド_TEST店舗',
      paymentType: 'card',
      nextPaymentDate: '2024-07-26',
      userData: {
        type: 'charge',
        cardholderName: 'taro yamada',
        email: 'taro@test.com',
        brand: 'visa',
        gateway: 'gateway6',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: '11ef3411-bbbb-4cde-9f20-2b3c4d5e6f71',
      storeId: '22af6520-d53e-764d-9d4e-ef01b66fa6d1',
      transactionTokenId: '11ef3414-eeee-4f01-c253-5e6f80919204',
      amount: 30000,
      currency: 'JPY',
      amountFormatted: 30000,
      status: SubscriptionStatus.Current,
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      installmentPlan: {
        planType: CombinedPlanType.FixedCycleAmount,
        fixedCycles: null,
        fixedCyclesAmount: 3000,
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      merchantName: '管理画面ガイド',
      storeName: '管理画面ガイド_Online店舗',
      paymentType: 'card',
      nextPaymentDate: '2024-08-10',
      userData: {
        type: 'charge',
        cardholderName: 'hanako suzuki',
        email: 'hanako@test.com',
        brand: 'mastercard',
        gateway: 'gateway6',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  totalHits: 2,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

