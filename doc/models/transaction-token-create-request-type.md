
# Transaction Token Create Request Type

Transaction Token Create Request Type schema.

## Enumeration

`TransactionTokenCreateRequestType`

## Fields

| Name |
|  --- |
| `OneTime` |
| `Subscription` |
| `Recurring` |

## Example

```ts
import { TransactionTokenCreateRequestType } from 'univapay-client-sdk';

const transactionTokenCreateRequestType = TransactionTokenCreateRequestType.Recurring;
```

