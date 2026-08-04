
# Merchant Webhook Online Configuration

Online payment settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookOnlineConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables online redirect and wallet payment flows. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookOnlineConfiguration } from 'univapay-client-sdk';

const merchantWebhookOnlineConfiguration: MerchantWebhookOnlineConfiguration = {
  enabled: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

