
# Subscription Suspend Request

Request body for suspending a subscription. The `schedule_settings.termination_mode`  field controls when the suspension takes effect.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionSuspendRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `scheduleSettings` | [`SuspendScheduleSettings \| undefined`](../../doc/models/suspend-schedule-settings.md) | Optional | Schedule-related settings. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionSuspendRequest,
  SubscriptionTerminationMode,
} from 'univapay-client-sdk';

const subscriptionSuspendRequest: SubscriptionSuspendRequest = {
  scheduleSettings: {
    terminationMode: SubscriptionTerminationMode.OnNextPayment,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

