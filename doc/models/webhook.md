
# Webhook

Represents a webhook subscription. Webhooks send event notifications to a specified URL when triggered by payment events.

*This model accepts additional fields of type unknown.*

## Structure

`Webhook`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier for the webhook. |
| `storeId` | `string \| null \| undefined` | Optional | ID of the store this webhook belongs to (null for merchant-level webhooks). |
| `merchantId` | `string \| null \| undefined` | Optional | ID of the merchant this webhook belongs to. |
| `triggers` | [`WebhookTrigger[] \| undefined`](../../doc/models/webhook-trigger.md) | Optional | List of event types that trigger this webhook. |
| `url` | `string \| undefined` | Optional | The endpoint URL that receives webhook POST requests. |
| `authToken` | `string \| null \| undefined` | Optional | Optional bearer token included in the `Authorization` header of webhook requests. Used to authenticate the webhook receiver. |
| `active` | `boolean \| undefined` | Optional | Whether this webhook is currently active and receiving events. |
| `isIntegration` | `boolean \| undefined` | Optional | Admin-only flag. Indicates this webhook is used for platform integration purposes. Not settable by merchants. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the webhook was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the webhook was last updated. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Webhook, WebhookTrigger } from 'univapay-client-sdk';

const webhook: Webhook = {
  id: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
  storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
  merchantId: '01234567-89ab-cdef-0123-456789abcdef',
  triggers: [
    WebhookTrigger.ChargeFinished,
    WebhookTrigger.RefundFinished
  ],
  url: 'https://example.com/webhooks/payments',
  authToken: 'my-secret-token',
  active: true,
  isIntegration: false,
  createdOn: '2026-04-01T00:00:00.000000Z',
  updatedOn: '2026-04-02T00:00:00.000000Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

