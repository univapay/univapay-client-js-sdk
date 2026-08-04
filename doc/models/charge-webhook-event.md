
# Charge Webhook Event

Webhook envelope for charge lifecycle events. Fired as `charge_updated` whenever a charge transitions to a new status (e.g., `pending` → `awaiting`), and as `charge_finished` when a charge reaches a terminal status (`successful`, `failed`, `error`). The `data` field contains the full Charge object at the time of the event.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeWebhookEvent`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string` | Required | Unique ID of this webhook delivery. |
| `event` | [`ChargeEvent`](../../doc/models/charge-event.md) | Required | Event type discriminator — `charge_updated` or `charge_finished`. |
| `data` | [`Charge \| undefined`](../../doc/models/charge.md) | Optional | Charge resource returned by the payments API. |
| `createdOn` | `string` | Required | Timestamp when the event was fired. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeEvent,
  ChargeMode,
  ChargeStatus,
  ChargeTransactionTokenType,
  ChargeWebhookEvent,
} from 'univapay-client-sdk';

const chargeWebhookEvent: ChargeWebhookEvent = {
  id: '11ef0000-0000-4000-8000-000000000001',
  event: ChargeEvent.ChargeUpdated,
  createdOn: '2026-04-09T07:35:50.000000Z',
  data: {
    id: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
    storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
    transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
    transactionTokenType: ChargeTransactionTokenType.Recurring,
    subscriptionId: '11ef335e-9aa5-c54a-8313-7f9847da313a',
    requestedAmount: 1250,
    requestedCurrency: 'USD',
    requestedAmountFormatted: 12.5,
    chargedAmount: 1250,
    chargedCurrency: 'USD',
    chargedAmountFormatted: 12.5,
    onlyDirectCurrency: false,
    status: ChargeStatus.Successful,
    error: null,
    mode: ChargeMode.Test,
    createdOn: '2024-06-26T01:51:30.000000Z',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

