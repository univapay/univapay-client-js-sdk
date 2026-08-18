
# Token Response Qr Scan Data

Token Response Qr Scan Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseQrScanData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | `string \| null` | Required | QR-CPM brand detected from the scanned code (e.g. `pay_pay`, `we_chat`, `qq`, `line_pay`, `au_pay`, `alipay_china`). This is an open value set — new brands may appear without notice. Returned as `null` when the scanned code could not be parsed into a known brand. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseQrScanData } from 'univapay-client-sdk';

const tokenResponseQrScanData: TokenResponseQrScanData = {
  brand: 'pay_pay',
};
```

