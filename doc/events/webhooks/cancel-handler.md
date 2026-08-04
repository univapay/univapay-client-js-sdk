## Cancel Handler

Cancel lifecycle events.

Events in this group are uniquely identified by the `event` field.

## Events

Events available in this group. Subscribe to receive webhook notifications when these events occur.

| Name | Description | Event Identifier |
|  --- | --- | --- |
| [cancelFinished](../../../doc/events/webhooks/cancel/cancel-finished.md) | Fired when a cancellation request reaches a terminal status (`successful`, `failed`, `error`). The `data` field contains the full Cancel object. | cancel_finished |

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  CancelHandler,
  CancelParsingResult,
  convertExpressRequest,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new CancelHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (CancelParsingResult.isCancelFinishedEvent(result)) {
    // Result narrowed down to type CancelFinished
    res.status(200).send(result);
  } else if (CancelParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

