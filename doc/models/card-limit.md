
# Card Limit

Per-card spending limit enforced on card payments, evaluated over a rolling duration.

*This model accepts additional fields of type unknown.*

## Structure

`CardLimit`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `amount` | `number \| undefined` | Optional | Maximum amount a single card may charge within `duration`. |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `amountFormatted` | `number \| undefined` | Optional | Limit amount formatted for display. |
| `duration` | `string \| undefined` | Optional | ISO-8601 period over which the limit is evaluated (e.g. P1M). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CardLimit } from 'univapay-client-sdk';

const cardLimit: CardLimit = {
  amount: 100000,
  currency: 'JPY',
  amountFormatted: 100000,
  duration: 'P1M',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

