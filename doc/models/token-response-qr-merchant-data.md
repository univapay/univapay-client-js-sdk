
# Token Response Qr Merchant Data

Token Response Qr Merchant Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseQrMerchantData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `qrImageUrl` | `string \| null` | Required | QR code payload to be rendered by the consumer (content varies by brand — may be a URL or an opaque code). Some brands return an image URL; others (e.g. convenience-store QR brands) return an opaque numeric code with no URL structure. Populated asynchronously shortly after token/charge creation — `null` until then. |
| `brand` | `string \| null \| undefined` | Optional | The QR-MPM brand this code was generated for. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseQrMerchantData } from 'univapay-client-sdk';

const tokenResponseQrMerchantData: TokenResponseQrMerchantData = {
  qrImageUrl: '71001234567890202604141200450',
  brand: 'pay_pay_merchant',
};
```

