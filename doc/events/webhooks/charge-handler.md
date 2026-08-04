## Charge Handler

Charge lifecycle events.

Events in this group are uniquely identified by the `event` field.

## Events

Events available in this group. Subscribe to receive webhook notifications when these events occur.

| Name | Description | Event Identifier |
|  --- | --- | --- |
| [chargeUpdated](../../../doc/events/webhooks/charge/charge-updated.md) | Fired whenever a charge transitions to a new status (e.g., `pending` → `awaiting`). The `data` field contains the full Charge object at the time of the event. | charge_updated |
| [chargeFinished](../../../doc/events/webhooks/charge/charge-finished.md) | Fired when a charge reaches a terminal status (`successful`, `failed`, `error`). The `data` field contains the full Charge object. | charge_finished |

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  ChargeHandler,
  ChargeParsingResult,
  convertExpressRequest,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new ChargeHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (ChargeParsingResult.isChargeUpdatedEvent(result)) {
    // Result narrowed down to type ChargeUpdated
    res.status(200).send(result);
  } else if (ChargeParsingResult.isChargeFinishedEvent(result)) {
    // Result narrowed down to type ChargeFinished
    res.status(200).send(result);
  } else if (ChargeParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

