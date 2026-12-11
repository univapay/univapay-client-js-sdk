
# Charge Capture Request

Request payload for capturing an authorized charge. Both fields are optional; omit the entire body to capture the full outstanding amount.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeCaptureRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number \| undefined` | Optional | The amount to capture. Must be less than or equal to the authorized amount. If omitted, the full outstanding authorized amount is captured. An amount lower than the authorized amount is a partial capture and is rejected with `PARTIAL_CAPTURE_NOT_ALLOWED` where partial capture is not enabled. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. Must exactly match the currency used during authorization. If omitted, defaults to the currency originally requested on the charge. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeCaptureRequest } from 'univapay-client-sdk';

const chargeCaptureRequest: ChargeCaptureRequest = {
  amount: 1000,
  currency: 'JPY',
};
```

