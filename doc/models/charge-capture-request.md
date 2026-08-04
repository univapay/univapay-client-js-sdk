
# Charge Capture Request

Request payload for capturing an authorized charge.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeCaptureRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number` | Required | The amount to capture. Must be less than or equal to the authorized amount. |
| `currency` | `string` | Required | ISO-4217 currency code. Must exactly match the currency used during authorization. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeCaptureRequest } from 'univapay-client-sdk';

const chargeCaptureRequest: ChargeCaptureRequest = {
  amount: 1000,
  currency: 'JPY',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

