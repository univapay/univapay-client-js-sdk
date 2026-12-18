
# Checkout Payment Type

Payment type identifier used throughout the checkout configuration.

## Enumeration

`CheckoutPaymentType`

## Fields

| Name |
|  --- |
| `Card` |
| `Konbini` |
| `ApplePay` |
| `Paidy` |
| `Online` |
| `BankTransfer` |

## Example

```ts
import { CheckoutPaymentType } from 'univapay-client-sdk';

const checkoutPaymentType = CheckoutPaymentType.Online;
```

