
# Api Error Detail

Structured detail entry describing a single API validation or business error.

*This model accepts additional fields of type unknown.*

## Structure

`ApiErrorDetail`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `field` | `string \| undefined` | Optional | The field name of the parameter that caused the error (lower_snake_case). |
| `reason` | `string \| undefined` | Optional | Detailed reason for the nested error (UPPER_SNAKE_CASE or English description). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ApiErrorDetail } from 'univapay-client-sdk';

const apiErrorDetail: ApiErrorDetail = {
  field: 'card_number',
  reason: 'INVALID_CARD_NUMBER',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

