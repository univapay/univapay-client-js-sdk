
# Token Create Qr Scan Data

Token Create Qr Scan Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateQrScanData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `scannedQr` | `string` | Required | The QR/barcode payload scanned from the customer's payment app (Customer-Presented Mode). Only valid when `type` is `one_time` — the server rejects `subscription`/`recurring` token types for this payment type. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreateQrScanData } from 'univapay-client-sdk';

const tokenCreateQrScanData: TokenCreateQrScanData = {
  scannedQr: '091234567890123456789012345',
};
```

