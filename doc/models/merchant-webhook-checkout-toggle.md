
# Merchant Webhook Checkout Toggle

Checkout feature toggle.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookCheckoutToggle`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables this checkout field in hosted payment flows. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookCheckoutToggle } from 'univapay-client-sdk';

const merchantWebhookCheckoutToggle: MerchantWebhookCheckoutToggle = {
  enabled: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

