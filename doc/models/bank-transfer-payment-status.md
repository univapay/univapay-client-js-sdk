
# Bank Transfer Payment Status

Payment status of a bank transfer charge.

## Enumeration

`BankTransferPaymentStatus`

## Fields

| Name |
|  --- |
| `Unpaid` |
| `Insufficient` |
| `Exact` |
| `Exceeded` |

## Example

```ts
import { BankTransferPaymentStatus } from 'univapay-client-sdk';

const bankTransferPaymentStatus = BankTransferPaymentStatus.Exact;
```

