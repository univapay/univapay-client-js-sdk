
# Charge Status

Charge Status schema.

## Enumeration

`ChargeStatus`

## Fields

| Name |
|  --- |
| `Pending` |
| `Awaiting` |
| `Authorized` |
| `Successful` |
| `Failed` |
| `Error` |
| `Canceled` |

## Example

```ts
import { ChargeStatus } from 'univapay-client-sdk';

const chargeStatus = ChargeStatus.Awaiting;
```

