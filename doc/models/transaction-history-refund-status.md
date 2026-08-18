
# Transaction History Refund Status

Status of a single refund entry.

## Enumeration

`TransactionHistoryRefundStatus`

## Fields

| Name |
|  --- |
| `Pending` |
| `Successful` |
| `Failed` |
| `Error` |

## Example

```ts
import { TransactionHistoryRefundStatus } from 'univapay-client-sdk';

const transactionHistoryRefundStatus = TransactionHistoryRefundStatus.Failed;
```

