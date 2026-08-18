
# Transaction History Refund Reason

Reason code for a refund.

## Enumeration

`TransactionHistoryRefundReason`

## Fields

| Name |
|  --- |
| `Duplicate` |
| `Fraud` |
| `CustomerRequest` |
| `SystemFailure` |
| `Chargeback` |
| `ChargebackFeeExempt` |
| `ChargebackReverse` |

## Example

```ts
import { TransactionHistoryRefundReason } from 'univapay-client-sdk';

const transactionHistoryRefundReason = TransactionHistoryRefundReason.Chargeback;
```

