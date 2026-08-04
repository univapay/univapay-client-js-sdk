import express, { Request, Response } from 'express';
import {
  ChargeHandler,
  ChargeParsingResult,
  convertExpressRequest,
} from '../../../../src';

const app = express();
app.use(express.json());

const handler = new ChargeHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (ChargeParsingResult.isChargeUpdatedEvent(result)) {
    // Result narrowed down to type ChargeUpdated
    res.status(200).send(result);
  } else if (ChargeParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});

export default app;
