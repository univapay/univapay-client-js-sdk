## Subscription Handler

Subscription lifecycle events.

Events in this group are uniquely identified by the `event` field.

## Events

Events available in this group. Subscribe to receive webhook notifications when these events occur.

| Name | Description | Event Identifier |
|  --- | --- | --- |
| [subscriptionCreated](../../../doc/events/webhooks/subscription/subscription-created.md) | Fired when a new subscription is created and its first payment has been initiated. The `data` field contains the full Subscription object. | subscription_created |
| [subscriptionPayment](../../../doc/events/webhooks/subscription/subscription-payment.md) | Fired when a scheduled subscription payment is successfully processed. The `data` field contains the full Subscription object. | subscription_payment |
| [subscriptionCompleted](../../../doc/events/webhooks/subscription/subscription-completed.md) | Fired when a subscription completes all of its scheduled payments. The `data` field contains the full Subscription object. | subscription_completed |
| [subscriptionFailure](../../../doc/events/webhooks/subscription/subscription-failure.md) | Fired when a scheduled subscription payment fails. The `data` field contains the full Subscription object. | subscription_failure |
| [subscriptionCanceled](../../../doc/events/webhooks/subscription/subscription-canceled.md) | Fired when a subscription is cancelled before all payments complete. The `data` field contains the full Subscription object. | subscription_canceled |
| [subscriptionSuspended](../../../doc/events/webhooks/subscription/subscription-suspended.md) | Fired when a subscription is suspended (paused). The `data` field contains the full Subscription object. | subscription_suspended |

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  convertExpressRequest,
  SubscriptionHandler,
  SubscriptionParsingResult,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new SubscriptionHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (SubscriptionParsingResult.isSubscriptionCreatedEvent(result)) {
    // Result narrowed down to type SubscriptionCreated
    res.status(200).send(result);
  } else if (SubscriptionParsingResult.isSubscriptionPaymentEvent(result)) {
    // Result narrowed down to type SubscriptionPayment
    res.status(200).send(result);
  } else if (SubscriptionParsingResult.isSubscriptionCompletedEvent(result)) {
    // Result narrowed down to type SubscriptionCompleted
    res.status(200).send(result);
  } else if (SubscriptionParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

