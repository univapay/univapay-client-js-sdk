## Bank-Transfer Handler

Bank transfer status update events.

Events in this group are uniquely identified by the `event` field.

## Events

Events available in this group. Subscribe to receive webhook notifications when these events occur.

| Name | Description | Event Identifier |
|  --- | --- | --- |
| [bankTransferStatusUpdated](../../../doc/events/webhooks/bank_transfer/bank-transfer-status-updated.md) | Fired when the payment status of a bank transfer charge changes (e.g., when a deposit is received and matched against the expected amount). The `data` field contains a `BankTransferStatusData` object with the extension record, deposit amounts, and originating charge/token metadata. | bank_transfer_status_updated |

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  BankTransferHandler,
  BankTransferParsingResult,
  convertExpressRequest,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new BankTransferHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (BankTransferParsingResult.isBankTransferStatusUpdatedEvent(result)) {
    // Result narrowed down to type BankTransferStatusUpdated
    res.status(200).send(result);
  } else if (BankTransferParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

