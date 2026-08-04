
# Suspend Schedule Settings

Schedule-related settings.

*This model accepts additional fields of type unknown.*

## Structure

`SuspendScheduleSettings`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `terminationMode` | [`SubscriptionTerminationMode \| undefined`](../../doc/models/subscription-termination-mode.md) | Optional | Subscription Termination Mode schema.<br><br>**Default**: `SubscriptionTerminationMode.Immediate` |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  SubscriptionTerminationMode,
  SuspendScheduleSettings,
} from 'univapay-client-sdk';

const suspendScheduleSettings: SuspendScheduleSettings = {
  terminationMode: SubscriptionTerminationMode.Immediate,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

