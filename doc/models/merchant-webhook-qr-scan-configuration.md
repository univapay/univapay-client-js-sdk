
# Merchant Webhook Qr Scan Configuration

QR scan payment settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookQrScanConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables QR scan payments. |
| `forbiddenQrScanGateways` | `string[] \| null \| undefined` | Optional | QR scan gateways disabled for the merchant. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookQrScanConfiguration } from 'univapay-client-sdk';

const merchantWebhookQrScanConfiguration: MerchantWebhookQrScanConfiguration = {
  enabled: true,
  forbiddenQrScanGateways: [
    'wechat'
  ],
};
```

