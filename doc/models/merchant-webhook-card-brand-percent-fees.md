
# Merchant Webhook Card Brand Percent Fees

Per-card-brand percent fee overrides.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookCardBrandPercentFees`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `visa` | `number \| null \| undefined` | Optional | Percent fee override applied to Visa transactions. |
| `americanExpress` | `number \| null \| undefined` | Optional | Percent fee override applied to American Express transactions. |
| `mastercard` | `number \| null \| undefined` | Optional | Percent fee override applied to Mastercard transactions. |
| `maestro` | `number \| null \| undefined` | Optional | Percent fee override applied to Maestro transactions. |
| `discover` | `number \| null \| undefined` | Optional | Percent fee override applied to Discover transactions. |
| `jcb` | `number \| null \| undefined` | Optional | Percent fee override applied to JCB transactions. |
| `dinersClub` | `number \| null \| undefined` | Optional | Percent fee override applied to Diners Club transactions. |
| `unionPay` | `number \| null \| undefined` | Optional | Percent fee override applied to UnionPay transactions. |
| `privateLabel` | `number \| null \| undefined` | Optional | Percent fee override applied to private-label card transactions. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookCardBrandPercentFees } from 'univapay-client-sdk';

const merchantWebhookCardBrandPercentFees: MerchantWebhookCardBrandPercentFees = {
  visa: 3.6,
  americanExpress: 133.02,
  mastercard: 3.6,
  maestro: 115.58,
  discover: 104.6,
  jcb: 3.8,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

