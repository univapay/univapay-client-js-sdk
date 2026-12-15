
# Token Response Qr Merchant Data

Token Response Qr Merchant Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseQrMerchantData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `qrImageUrl` | `string \| null` | Required | QR code payload for the consumer to scan. |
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

