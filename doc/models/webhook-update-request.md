
# Webhook Update Request

Request body for updating a webhook. All fields are optional. Omitted fields are left unchanged.

*This model accepts additional fields of type unknown.*

## Structure

`WebhookUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `triggers` | [`WebhookTrigger[] \| undefined`](../../doc/models/webhook-trigger.md) | Optional | Replace the trigger list. Must be non-empty if provided. |
| `url` | `string \| undefined` | Optional | Update the webhook endpoint URL. |
| `authToken` | `string \| null \| undefined` | Optional | Update or clear the auth token. Send `null` to remove. |
| `active` | `boolean \| undefined` | Optional | Enable or disable the webhook. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { WebhookTrigger, WebhookUpdateRequest } from 'univapay-client-sdk';

const webhookUpdateRequest: WebhookUpdateRequest = {
  triggers: [
    WebhookTrigger.SubscriptionCreated,
    WebhookTrigger.BankTransferStatusUpdated
  ],
  url: 'url6',
  authToken: 'auth_token8',
  active: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

