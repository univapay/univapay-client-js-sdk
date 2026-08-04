
# Subscription Patch Payment Request

Request body for updating a scheduled payment. All fields are optional. Omitted fields are left unchanged.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionPatchPaymentRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `dueDate` | `string \| undefined` | Optional | New due date for this payment (YYYY-MM-DD).  Only available to merchants with permission to edit payment dates. |
| `isPaid` | `boolean \| undefined` | Optional | Mark this payment as paid. Setting to `true` will trigger scheduling  of the next payment in the cycle. |
| `terminateWithStatus` | [`SubscriptionTerminateWithStatus \| null \| undefined`](../../doc/models/subscription-terminate-with-status.md) | Optional | Schedule a status transition on a payment's due date. Set to `suspended` or `canceled` to schedule termination. Send `null` to cancel a previously scheduled transition. |
| `retryInterval` | `string \| null \| undefined` | Optional | ISO-8601 Duration override for the retry interval on a scheduled payment (for example `P3D`). Send `null` to clear. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionPatchPaymentRequest } from 'univapay-client-sdk';

const subscriptionPatchPaymentRequest: SubscriptionPatchPaymentRequest = {
  dueDate: '2026-09-01',
  isPaid: false,
  terminateWithStatus: null,
  retryInterval: 'P3D',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

