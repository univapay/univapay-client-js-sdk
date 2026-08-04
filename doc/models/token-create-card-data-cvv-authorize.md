
# Token Create Card Data Cvv Authorize

Token Create Card Data Cvv Authorize schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateCardDataCvvAuthorize`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Enabled value.<br><br>**Default**: `false` |
| `currency` | `string \| undefined` | Optional | ISO-4217 currency code. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreateCardDataCvvAuthorize } from 'univapay-client-sdk';

const tokenCreateCardDataCvvAuthorize: TokenCreateCardDataCvvAuthorize = {
  enabled: false,
  currency: 'JPY',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

