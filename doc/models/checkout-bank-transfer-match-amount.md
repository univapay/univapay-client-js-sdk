
# Checkout Bank Transfer Match Amount

Deposit-matching policy applied to bank transfer payments.

## Enumeration

`CheckoutBankTransferMatchAmount`

## Fields

| Name |
|  --- |
| `Exact` |
| `Maximum` |
| `Minimum` |
| `Disabled` |

## Example

```ts
import { CheckoutBankTransferMatchAmount } from 'univapay-client-sdk';

const checkoutBankTransferMatchAmount = CheckoutBankTransferMatchAmount.Minimum;
```

