
# Bank Transfer Event

Event type discriminator — always `bank_transfer_status_updated` for this callback.

## Enumeration

`BankTransferEvent`

## Fields

| Name |
|  --- |
| `BankTransferStatusUpdated` |

## Example

```ts
import { BankTransferEvent } from 'univapay-client-sdk';

const bankTransferEvent = BankTransferEvent.BankTransferStatusUpdated;
```

