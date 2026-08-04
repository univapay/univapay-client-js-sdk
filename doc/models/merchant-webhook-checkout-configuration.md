
# Merchant Webhook Checkout Configuration

Checkout field collection settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookCheckoutConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `ecEmail` | [`MerchantWebhookCheckoutToggle \| undefined`](../../doc/models/merchant-webhook-checkout-toggle.md) | Optional | Checkout feature toggle. |
| `ecProducts` | [`MerchantWebhookCheckoutToggle \| undefined`](../../doc/models/merchant-webhook-checkout-toggle.md) | Optional | Checkout feature toggle. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookCheckoutConfiguration } from 'univapay-client-sdk';

const merchantWebhookCheckoutConfiguration: MerchantWebhookCheckoutConfiguration = {
  ecEmail: {
    enabled: true,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  ecProducts: {
    enabled: true,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

