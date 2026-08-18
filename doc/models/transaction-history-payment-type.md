
# Transaction History Payment Type

The payment method used for the underlying charge.

## Enumeration

`TransactionHistoryPaymentType`

## Fields

| Name |
|  --- |
| `Card` |
| `QrScan` |
| `QrMerchant` |
| `Konbini` |
| `ApplePay` |
| `Paidy` |
| `Online` |
| `BankTransfer` |

## Example

```ts
import { TransactionHistoryPaymentType } from 'univapay-client-sdk';

const transactionHistoryPaymentType = TransactionHistoryPaymentType.QrMerchant;
```

