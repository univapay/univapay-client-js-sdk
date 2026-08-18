
# Checkout Installment Card Processor

Card-processor capabilities available for installment payments.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutInstallmentCardProcessor`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `revolving` | `boolean \| undefined` | Optional | Whether revolving installment payments are allowed. |
| `fixedCycle` | `boolean \| undefined` | Optional | Whether fixed-cycle installment payments are allowed. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutInstallmentCardProcessor } from 'univapay-client-sdk';

const checkoutInstallmentCardProcessor: CheckoutInstallmentCardProcessor = {
  revolving: true,
  fixedCycle: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

