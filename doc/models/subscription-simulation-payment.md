
# Subscription Simulation Payment

A single scheduled payment produced by the subscription plan simulation.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionSimulationPayment`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `dueDate` | `string \| undefined` | Optional | Scheduled due date for this simulated payment (YYYY-MM-DD). |
| `zoneId` | `string \| undefined` | Optional | IANA timezone identifier used to resolve the due date. |
| `amount` | `number \| undefined` | Optional | Amount to be charged on this cycle, in the smallest currency unit.<br><br>**Constraints**: `>= 0` |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `isPaid` | `boolean \| undefined` | Optional | Always `false` for simulated payments — no real payment has been made. |
| `isLastPayment` | `boolean \| undefined` | Optional | Whether this is the final payment in the simulated schedule. |
| `successfulPaymentDate` | `string \| null \| undefined` | Optional | Always `null` for simulated payments — populated only once a real payment settles. |
| `terminateWithStatus` | [`TerminateWithStatus \| null \| undefined`](../../doc/models/terminate-with-status.md) | Optional | The status the subscription would transition to on this payment's due date, if a termination is scheduled. `null` when no termination applies. |
| `retryInterval` | `string \| null \| undefined` | Optional | ISO-8601 Duration for the retry interval applied if this payment fails (e.g., P5D). `null` if no retry interval is configured. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionSimulationPayment } from 'univapay-client-sdk';

const subscriptionSimulationPayment: SubscriptionSimulationPayment = {
};
```

