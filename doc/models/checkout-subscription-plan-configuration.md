
# Checkout Subscription Plan Configuration

Univapay-side subscription plan configuration applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutSubscriptionPlanConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether subscription plans are enabled. |
| `fixedCycle` | `boolean \| undefined` | Optional | Whether fixed-cycle subscription plans are allowed. |
| `fixedCycleAmount` | `boolean \| undefined` | Optional | Whether fixed-cycle-amount subscription plans are allowed. |
| `supportedPaymentTypes` | [`CheckoutPaymentType[] \| undefined`](../../doc/models/checkout-payment-type.md) | Optional | Payment types eligible for subscription plans. |
| `minChargeAmount` | [`CheckoutMoneyAmount \| null \| undefined`](../../doc/models/checkout-money-amount.md) | Optional | Minimum charge amount eligible for subscription plans. `null` when unrestricted. |
| `maxPayoutPeriod` | `string \| null \| undefined` | Optional | ISO-8601 period bounding the maximum payout delay for subscription settlements. `null` when unrestricted. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CheckoutPaymentType,
  CheckoutSubscriptionPlanConfiguration,
} from 'univapay-client-sdk';

const checkoutSubscriptionPlanConfiguration: CheckoutSubscriptionPlanConfiguration = {
  enabled: true,
  fixedCycle: true,
  fixedCycleAmount: true,
  supportedPaymentTypes: [
    CheckoutPaymentType.Card
  ],
  minChargeAmount: null,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

