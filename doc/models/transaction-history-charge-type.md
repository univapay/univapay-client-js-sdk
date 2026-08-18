
# Transaction History Charge Type

Whether the underlying charge was a normal charge or a CVV authorization.

## Enumeration

`TransactionHistoryChargeType`

## Fields

| Name |
|  --- |
| `Normal` |
| `CvvAuth` |

## Example

```ts
import { TransactionHistoryChargeType } from 'univapay-client-sdk';

const transactionHistoryChargeType = TransactionHistoryChargeType.Normal;
```

