
# Token Cvv Auth Check Updated

Fired when the CVV auth check status for a token changes. The `data` field contains the full TransactionToken object.

## Headers

This event's request contains the following headers.

| Name | Description |
|  --- | --- |
| Idempotency-Key | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| Content-Type |  |

## Payload Type

This event's request payload is of type [TokenWebhookEvent](../../../../doc/models/token-webhook-event.md).

## Payload Example

```json
{
  "id": "11ef0000-0000-4000-8000-000000000001",
  "event": "token_cvv_auth_check_updated",
  "data": {
    "id": "6426bbd2-17bd-41bf-883b-1fe970db48ee",
    "store_id": "fc264608-9a9e-495e-844e-a08129a81af4",
    "email": "test@univapay.com",
    "payment_type": "card",
    "active": true,
    "mode": "live",
    "type": "recurring",
    "confirmed": true,
    "metadata": {
      "customer_id": "cust_12345"
    },
    "created_on": "2026-04-09T07:35:50.000000Z",
    "updated_on": "2026-04-09T07:35:50.000000Z",
    "data": {
      "card": {
        "cardholder": "TARO YAMADA",
        "exp_month": 12,
        "exp_year": 2026,
        "brand": "visa",
        "last_four": "4242",
        "card_bin": "card_bin0",
        "exampleAdditionalProperty": {
          "key1": "val1",
          "key2": "val2"
        }
      },
      "cvv_authorize": {
        "enabled": true,
        "status": "current",
        "charge_id": null,
        "credentials_id": null,
        "currency": "JPY",
        "exampleAdditionalProperty": {
          "key1": "val1",
          "key2": "val2"
        }
      },
      "billing": null,
      "cvv_authorize_check": null,
      "three_ds": null,
      "exampleAdditionalProperty": {
        "key1": "val1",
        "key2": "val2"
      }
    },
    "exampleAdditionalProperty": {
      "key1": "val1",
      "key2": "val2"
    }
  },
  "created_on": "2026-04-09T07:35:50.000000Z",
  "exampleAdditionalProperty": {
    "key1": "val1",
    "key2": "val2"
  }
}
```

## SDK Usage Example

```ts
import express, { Request, Response } from 'express';
import {
  convertExpressRequest,
  TokenHandler,
  TokenParsingResult,
} from 'univapay-client-sdk';

const app = express();
app.use(express.json());

const handler = new TokenHandler();

app.post('/webhooks', (req: Request, res: Response) => {
  // Use the provided handler to parse the incoming event
  const result = handler.parseEvent(convertExpressRequest(req));

  if (TokenParsingResult.isTokenCvvAuthCheckUpdatedEvent(result)) {
    // Result narrowed down to type TokenCvvAuthCheckUpdated
    res.status(200).send(result);
  } else if (TokenParsingResult.isEventTypeUnknown(result)) {
    // Result narrowed down to type UnknownEvent
    res.status(400).send(result);
  }
});
```

## Accepted Server Responses

The server should responds with one of the following status codes:

| Status Code | Description |
|  --- | --- |
| 200 | Return 200 to acknowledge receipt of the event. Returns an empty JSON object. |

