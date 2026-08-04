
# Webhook Create Request

Request body to create a new store-level webhook subscription.

*This model accepts additional fields of type unknown.*

## Structure

`WebhookCreateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `triggers` | [`WebhookTrigger[]`](../../doc/models/webhook-trigger.md) | Required | List of event types that trigger this webhook. Must be non-empty and contain only events valid for the store level. |
| `url` | `string` | Required | The URL to POST webhook payloads to. |
| `authToken` | `string \| null \| undefined` | Optional | Optional bearer token sent in the `Authorization` header of webhook requests. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { WebhookCreateRequest, WebhookTrigger } from 'univapay-client-sdk';

const webhookCreateRequest: WebhookCreateRequest = {
  triggers: [
    WebhookTrigger.ChargeFinished
  ],
  url: 'https://example.com/webhooks/payments',
  authToken: 'my-secret-token',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

