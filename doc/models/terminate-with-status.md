
# Terminate with Status

The status the subscription would transition to on this payment's due date, if a termination is scheduled. `null` when no termination applies.

## Enumeration

`TerminateWithStatus`

## Fields

| Name |
|  --- |
| `Suspended` |
| `Canceled` |

## Example

```ts
import { TerminateWithStatus } from 'univapay-client-sdk';

const terminateWithStatus = TerminateWithStatus.Suspended;
```

