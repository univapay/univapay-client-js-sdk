
# Webhook List

Paginated list of webhooks.

*This model accepts additional fields of type unknown.*

## Structure

`WebhookList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`Webhook[] \| undefined`](../../doc/models/webhook.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { WebhookList, WebhookTrigger } from 'univapay-client-sdk';

const webhookList: WebhookList = {
  items: [
    {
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
    },
    {
      id: 'e4f5a6b7-c8d9-0123-ef01-23456789abcd',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      triggers: [
        WebhookTrigger.SubscriptionPayment,
        WebhookTrigger.SubscriptionFailure
      ],
      url: 'https://example.com/webhooks/subscriptions',
      authToken: null,
      active: true,
      isIntegration: false,
      createdOn: '2026-04-03T08:30:00.000000Z',
      updatedOn: '2026-04-03T08:30:00.000000Z',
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

