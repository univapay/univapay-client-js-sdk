## Refund Handler

Refund lifecycle events.

Events in this group are uniquely identified by the `event` field.

## Events

Events available in this group. Subscribe to receive webhook notifications when these events occur.

| Name | Description | Event Identifier |
|  --- | --- | --- |
| [refundFinished](../../../doc/events/webhooks/refund/refund-finished.md) | Fired when a refund reaches a terminal status (`successful`, `failed`, `error`). The `data` field contains the full Refund object. | refund_finished |

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  convertExpressRequest,
  RefundHandler,
  RefundParsingResult,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new RefundHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (RefundParsingResult.isRefundFinishedEvent(result)) {
    // Result narrowed down to type RefundFinished
    res.status(200).send(result);
  } else if (RefundParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

