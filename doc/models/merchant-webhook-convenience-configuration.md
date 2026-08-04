
# Merchant Webhook Convenience Configuration

Convenience-store payment settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookConvenienceConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables convenience-store payments. |
| `expiration` | `string \| null \| undefined` | Optional | ISO-8601 duration before convenience payment expiry. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookConvenienceConfiguration } from 'univapay-client-sdk';

const merchantWebhookConvenienceConfiguration: MerchantWebhookConvenienceConfiguration = {
  enabled: true,
  expiration: 'P3D',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

