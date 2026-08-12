
# Subscription Next Payment

Next scheduled payment details for a subscription.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionNextPayment`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `dueDate` | `string \| undefined` | Optional | Scheduled due date. |
| `zoneId` | `string \| undefined` | Optional | IANA timezone identifier. |
| `amount` | `number \| undefined` | Optional | Amount in the smallest currency unit. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `amountFormatted` | `number \| undefined` | Optional | Amount formatted for display. |
| `isPaid` | `boolean \| undefined` | Optional | Whether the payment has been paid. |
| `isLastPayment` | `boolean \| undefined` | Optional | Whether this is the final payment in the schedule. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `updatedOn` | `string \| undefined` | Optional | Timestamp when the resource was last updated. |
| `retryDate` | `string \| null \| undefined` | Optional | Scheduled retry date. |
| `terminateWithStatus` | [`SubscriptionTerminateWithStatus \| null \| undefined`](../../doc/models/subscription-terminate-with-status.md) | Optional | Schedule a status transition on a payment's due date. Set to `suspended` or `canceled` to schedule termination. Send `null` to cancel a previously scheduled transition. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionNextPayment } from 'univapay-client-sdk';

const subscriptionNextPayment: SubscriptionNextPayment = {
};
```

