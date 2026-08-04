
# Webhook Event List

Paginated list of webhook events.

*This model accepts additional fields of type unknown.*

## Structure

`WebhookEventList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`WebhookEvent[] \| undefined`](../../doc/models/webhook-event.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { WebhookEventList, WebhookTrigger } from 'univapay-client-sdk';

const webhookEventList: WebhookEventList = {
  items: [
    {
      id: 'e1f2a3b4-c5d6-7890-efab-123456789cde',
      webhookId: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
      event: WebhookTrigger.ChargeFinished,
      data: { 'key1': 'val1', 'key2': 'val2' },
      successful: true,
      firedOn: '2026-04-09T07:36:00.000000Z',
      errorMessage: null,
      createdOn: '2026-04-09T07:35:50.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: 'f2a3b4c5-d6e7-8901-fabc-23456789cdef',
      webhookId: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
      event: WebhookTrigger.RefundFinished,
      data: { 'key1': 'val1', 'key2': 'val2' },
      successful: true,
      firedOn: '2026-04-10T11:00:05.000000Z',
      errorMessage: null,
      createdOn: '2026-04-10T11:00:00.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

