
# Merchant Webhook Paidy Configuration

Paidy payment settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookPaidyConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables Paidy payments. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookPaidyConfiguration } from 'univapay-client-sdk';

const merchantWebhookPaidyConfiguration: MerchantWebhookPaidyConfiguration = {
  enabled: false,
};
```

