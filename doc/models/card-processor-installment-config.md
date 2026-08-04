
# Card Processor Installment Config

Card-processor capabilities available for installment payments.

*This model accepts additional fields of type unknown.*

## Structure

`CardProcessorInstallmentConfig`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `revolving` | `boolean \| null \| undefined` | Optional | Allows revolving payments through supported processors. |
| `fixedCycle` | `boolean \| null \| undefined` | Optional | Allows fixed-cycle installment payments through supported processors. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CardProcessorInstallmentConfig } from 'univapay-client-sdk';

const cardProcessorInstallmentConfig: CardProcessorInstallmentConfig = {
  revolving: true,
  fixedCycle: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

