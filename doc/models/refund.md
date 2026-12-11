
# Refund

Represents a refund issued against a charge.

*This model accepts additional fields of type unknown.*

## Structure

`Refund`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `chargeId` | `string \| undefined` | Optional | Charge identifier. |
| `status` | [`RefundStatus \| undefined`](../../doc/models/refund-status.md) | Optional | Current status of the refund. `pending`: The refund has been created and is being processed. `successful`: The refund was processed successfully. `failed`: The refund was rejected by the gateway. `error`: An unexpected error occurred during processing. |
| `amount` | `number \| undefined` | Optional | Refund amount in the smallest currency unit (e.g., cents for USD, yen for JPY). |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. Must match the charged currency. |
| `amountFormatted` | `number \| undefined` | Optional | Refund amount formatted for display. |
| `reason` | [`RefundReasonResponse \| null \| undefined`](../../doc/models/refund-reason-response.md) | Optional | Refund reason returned by the API, or `null` when unset. |
| `message` | `string \| null \| undefined` | Optional | Optional free-text note about the refund. |
| `error` | [`PaymentError \| null \| undefined`](../../doc/models/payment-error.md) | Optional | Payment error details, or null if successful. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `mode` | [`ChargeMode \| undefined`](../../doc/models/charge-mode.md) | Optional | Charge Mode schema. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeMode,
  Refund,
  RefundReasonResponse,
  RefundStatus,
} from 'univapay-client-sdk';

const refund: Refund = {
  id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
  storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
  chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
  status: RefundStatus.Pending,
  amount: 1000,
  currency: 'JPY',
  amountFormatted: 1000,
  reason: RefundReasonResponse.CustomerRequest,
  message: 'Customer returned item',
  error: {
    code: 301,
    message: 'Card number error.',
    detail: 'The provided card number failed validation.',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  metadata: {
    orderId: '12345',
    univapayName: 'String9',
    univapayPhoneNumber: 'String3',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  mode: ChargeMode.Live,
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:36:00Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

