
# Transaction Token Create Request Payment Type

Transaction Token Create Request Payment Type schema.

## Enumeration

`TransactionTokenCreateRequestPaymentType`

## Fields

| Name |
|  --- |
| `Card` |
| `Online` |
| `Konbini` |
| `BankTransfer` |

## Example

```ts
import {
  TransactionTokenCreateRequestPaymentType,
} from 'univapay-client-sdk';

const transactionTokenCreateRequestPaymentType = TransactionTokenCreateRequestPaymentType.Konbini;
```

