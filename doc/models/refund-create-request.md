
# Refund Create Request

Request body for creating a refund against a successful charge. Konbini and bank transfer charges cannot be refunded.

*This model accepts additional fields of type unknown.*

## Structure

`RefundCreateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number` | Required | Amount to refund in the smallest currency unit. Must be greater than 0 and not exceed the charge's `charged_amount`. Partial refunds are supported for most payment methods. |
| `currency` | `string` | Required | ISO-4217 currency code. Must exactly match the charge's `charged_currency`. For a currency-converted charge this is the currency the charge was processed in, not the `requested_currency`. |
| `reason` | [`RefundReasonRequest \| undefined`](../../doc/models/refund-reason-request.md) | Optional | The reason for the refund (merchant-settable values). `duplicate`: A duplicate charge was made. `fraud`: The charge is fraudulent. `customer_request`: The customer requested the refund. |
| `message` | `string \| undefined` | Optional | Optional free-text note about the reason for the refund. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  RefundCreateRequest,
  RefundReasonRequest,
} from 'univapay-client-sdk';

const refundCreateRequest: RefundCreateRequest = {
  amount: 1000,
  currency: 'JPY',
  reason: RefundReasonRequest.CustomerRequest,
  message: 'Customer returned item',
};
```

