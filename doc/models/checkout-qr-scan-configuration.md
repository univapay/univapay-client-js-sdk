
# Checkout Qr Scan Configuration

QR-scan (CPM) payment settings applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutQrScanConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether QR-scan payments are enabled. |
| `forbiddenQrScanGateways` | `string[] \| null \| undefined` | Optional | QR-scan gateways disabled for the merchant. Common values include `alipay`, `alipay_plus`, `pay_pay`, `we_chat`, `univapay`, and `test`. `null` when no gateway is forbidden. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutQrScanConfiguration } from 'univapay-client-sdk';

const checkoutQrScanConfiguration: CheckoutQrScanConfiguration = {
  enabled: true,
  forbiddenQrScanGateways: [
    'forbidden_qr_scan_gateways1',
    'forbidden_qr_scan_gateways0'
  ],
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

