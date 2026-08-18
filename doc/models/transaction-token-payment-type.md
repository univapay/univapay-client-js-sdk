
# Transaction Token Payment Type

Transaction Token Payment Type schema.

## Enumeration

`TransactionTokenPaymentType`

## Fields

| Name |
|  --- |
| `Card` |
| `Paidy` |
| `Online` |
| `Konbini` |
| `BankTransfer` |
| `QrScan` |
| `QrMerchant` |

## Example

```ts
import { TransactionTokenPaymentType } from 'univapay-client-sdk';

const transactionTokenPaymentType = TransactionTokenPaymentType.Card;
```

