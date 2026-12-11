
# Token Webhook Event

Webhook envelope for transaction token lifecycle events. Fired as `token_created` when a token is created, `token_updated` on metadata changes, `token_three_ds_updated` on 3-D Secure data changes, `token_cvv_auth_updated` on CVV authorization changes, `token_cvv_auth_check_updated` on CVV auth check changes, `token_replaced` when a token is replaced by a new one (e.g., after a card update), and `recurring_token_deleted` when a recurring token is deleted. The `data` field contains the full TransactionToken object at the time of the event.

*This model accepts additional fields of type unknown.*

## Structure

`TokenWebhookEvent`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique ID of this webhook delivery. |
| `event` | [`TokenEvent`](../../doc/models/token-event.md) | Required | Event type discriminator — `token_created`, `token_updated`, `token_three_ds_updated`, `token_cvv_auth_updated`, `token_cvv_auth_check_updated`, `token_replaced`, or `recurring_token_deleted`. |
| `data` | [`TransactionToken \| undefined`](../../doc/models/containers/transaction-token.md) | Optional | Stored transaction token resource. `payment_type` discriminates which variant applies — and therefore the concrete shape of `data` — per the mapping above. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the event was fired. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TokenEvent,
  TokenWebhookEvent,
  TransactionTokenMode,
  TransactionTokenType,
} from 'univapay-client-sdk';

const tokenWebhookEvent: TokenWebhookEvent = {
  event: TokenEvent.TokenCreated,
  id: '11ef0000-0000-4000-8000-000000000001',
  data: {
    paymentType: 'card',
    data: {
      card: {
        cardholder: 'TARO YAMADA',
        expMonth: 12,
        expYear: 2026,
        lastFour: '4242',
        brand: 'visa',
      },
    },
    id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
    storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
    email: 'test@univapay.com',
    active: true,
    mode: TransactionTokenMode.Live,
    type: TransactionTokenType.Recurring,
    confirmed: true,
    metadata: {
      'customer_id': 'cust_12345'
    },
    createdOn: '2026-04-09T07:35:50.000000Z',
    updatedOn: '2026-04-09T07:35:50.000000Z',
  },
  createdOn: '2026-04-09T07:35:50.000000Z',
};
```

