
# Subscription Schedule Settings

Schedule settings applied to a subscription.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionScheduleSettings`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `startOn` | `string \| undefined` | Optional | Date when the recurring schedule starts (YYYY-MM-DD). |
| `zoneId` | `string \| undefined` | Optional | IANA Timezone ID. |
| `preserveEndOfMonth` | `boolean \| undefined` | Optional | If true, subsequent charges will always occur on the last day of the month. |
| `retryInterval` | `string \| undefined` | Optional | ISO-8601 Duration for retry interval if payment fails (e.g., P5D). |
| `terminationMode` | [`SubscriptionTerminationMode \| undefined`](../../doc/models/subscription-termination-mode.md) | Optional | Subscription Termination Mode schema.<br><br>**Default**: `SubscriptionTerminationMode.Immediate` |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionScheduleSettings } from 'univapay-client-sdk';

const subscriptionScheduleSettings: SubscriptionScheduleSettings = {
};
```

