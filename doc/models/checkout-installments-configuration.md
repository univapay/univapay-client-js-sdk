
# Checkout Installments Configuration

Installment plan configuration applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutInstallmentsConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether installment plans are enabled. |
| `cardProcessor` | [`CheckoutInstallmentCardProcessor \| undefined`](../../doc/models/checkout-installment-card-processor.md) | Optional | Card-processor capabilities available for installment payments. |
| `supportedPaymentTypes` | [`CheckoutPaymentType[] \| undefined`](../../doc/models/checkout-payment-type.md) | Optional | Payment types eligible for installment plans. |
| `minChargeAmount` | [`CheckoutMoneyAmount \| null \| undefined`](../../doc/models/checkout-money-amount.md) | Optional | Minimum charge amount eligible for installment plans. `null` when unrestricted. |
| `maxPayoutPeriod` | `string \| null \| undefined` | Optional | ISO-8601 period bounding the maximum payout delay for installment settlements. `null` when unrestricted. |
| `onlyWithProcessor` | `boolean \| undefined` | Optional | Whether installment plans are restricted to processor-backed flows. Always `true` — retained for backwards compatibility. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CheckoutInstallmentsConfiguration,
  CheckoutPaymentType,
} from 'univapay-client-sdk';

const checkoutInstallmentsConfiguration: CheckoutInstallmentsConfiguration = {
  enabled: true,
  cardProcessor: {
    revolving: false,
    fixedCycle: false,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  supportedPaymentTypes: [
    CheckoutPaymentType.Card
  ],
  minChargeAmount: null,
  maxPayoutPeriod: 'max_payout_period8',
  onlyWithProcessor: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

