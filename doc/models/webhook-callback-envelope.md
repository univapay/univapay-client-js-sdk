
# Webhook Callback Envelope

Common wrapper POSTed to your webhook URL for every event. The `data` field contains the domain object relevant to the event type.

*This model accepts additional fields of type unknown.*

## Structure

`WebhookCallbackEnvelope`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique ID of this webhook delivery. |
| `event` | [`WebhookTrigger`](../../doc/models/webhook-trigger.md) | Required | Event type that triggers a webhook notification. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the event was fired. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { WebhookCallbackEnvelope, WebhookTrigger } from 'univapay-client-sdk';

const webhookCallbackEnvelope: WebhookCallbackEnvelope = {
  event: WebhookTrigger.ChargeFinished,
  id: '11ef0000-0000-4000-8000-000000000001',
  createdOn: '2026-04-09T07:35:50.000000Z',
  additionalProperties: {
    'data': { 'id': '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98', 'created_on': '2024-06-26T01: 51: 30.000000Z' }
  },
};
```

