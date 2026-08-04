
# Charge Event

Event type discriminator — `charge_updated` or `charge_finished`.

## Enumeration

`ChargeEvent`

## Fields

| Name |
|  --- |
| `ChargeUpdated` |
| `ChargeFinished` |

## Example

```ts
import { ChargeEvent } from 'univapay-client-sdk';

const chargeEvent = ChargeEvent.ChargeUpdated;
```

