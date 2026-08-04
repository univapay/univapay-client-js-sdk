## Customs Handler

Customs declaration lifecycle events.

Events in this group are uniquely identified by the `event` field.

## Events

Events available in this group. Subscribe to receive webhook notifications when these events occur.

| Name | Description | Event Identifier |
|  --- | --- | --- |
| [customsDeclarationFinished](../../../doc/events/webhooks/customs/customs-declaration-finished.md) | Fired when a customs declaration associated with a charge reaches a terminal state. The `data` field contains the CustomsDeclaration resource returned by the backend formatter. | customs_declaration_finished |

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  convertExpressRequest,
  CustomsHandler,
  CustomsParsingResult,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new CustomsHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (CustomsParsingResult.isCustomsDeclarationFinishedEvent(result)) {
    // Result narrowed down to type CustomsDeclarationFinished
    res.status(200).send(result);
  } else if (CustomsParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

