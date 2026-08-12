
# Webhook Event

Represents a single delivery attempt of a webhook event, including the payload sent and the delivery outcome.

*This model accepts additional fields of type unknown.*

## Structure

`WebhookEvent`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier for the webhook event. |
| `webhookId` | `string \| undefined` | Optional | ID of the parent webhook. |
| `event` | [`WebhookTrigger \| undefined`](../../doc/models/webhook-trigger.md) | Optional | Event type that triggers a webhook notification. |
| `data` | `unknown \| undefined` | Optional | Domain object payload for webhook deliveries. The actual structure depends on the event type — see each webhook callback schema for the specific payload shape. |
| `successful` | `boolean \| undefined` | Optional | Whether the webhook delivery was acknowledged (HTTP 2xx). |
| `firedOn` | `string \| undefined` | Optional | Timestamp when the webhook was dispatched. |
| `errorMessage` | `string \| null \| undefined` | Optional | Error message if delivery failed. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the event was created. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { WebhookEvent } from 'univapay-client-sdk';

const webhookEvent: WebhookEvent = {
};
```

