
# Direct Debit Registration Origin

Where the bank account was registered from — `merchant_console` for the merchant dashboard, `anywhere` otherwise.

## Enumeration

`DirectDebitRegistrationOrigin`

## Fields

| Name |
|  --- |
| `Anywhere` |
| `MerchantConsole` |

## Example

```ts
import { DirectDebitRegistrationOrigin } from 'univapay-client-sdk';

const directDebitRegistrationOrigin = DirectDebitRegistrationOrigin.Anywhere;
```

