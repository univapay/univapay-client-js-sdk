
# Transaction History Mode

Environment mode: `live` and `test` reflect the credential used to authenticate, while `live_test` is reserved for privileged callers testing against live-mode data.

## Enumeration

`TransactionHistoryMode`

## Fields

| Name |
|  --- |
| `Live` |
| `Test` |
| `LiveTest` |

## Example

```ts
import { TransactionHistoryMode } from 'univapay-client-sdk';

const transactionHistoryMode = TransactionHistoryMode.Test;
```

