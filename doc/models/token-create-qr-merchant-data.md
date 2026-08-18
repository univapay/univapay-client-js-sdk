
# Token Create Qr Merchant Data

Token Create Qr Merchant Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateQrMerchantData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | `string` | Required | The QR-MPM brand to generate a merchant-presented-mode code for. Validated strictly server-side against a supported brand list. Common values include `rakuten_pay_merchant`, `alipay_merchant_qr`, `pay_pay_merchant`, `d_barai_mpm`, `we_chat_mpm`. Treat this as an open value set — the server may add brands over time. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreateQrMerchantData } from 'univapay-client-sdk';

const tokenCreateQrMerchantData: TokenCreateQrMerchantData = {
  brand: 'pay_pay_merchant',
};
```

