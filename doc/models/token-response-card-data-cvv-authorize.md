
# Token Response Card Data Cvv Authorize

Token Response Card Data Cvv Authorize schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseCardDataCvvAuthorize`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Enabled value. |
| `status` | `string \| null \| undefined` | Optional | Current status of the resource. |
| `chargeId` | `string \| null \| undefined` | Optional | Charge identifier. |
| `credentialsId` | `string \| null \| undefined` | Optional | Credentials identifier. |
| `currency` | `string \| null \| undefined` | Optional | ISO-4217 currency code. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseCardDataCvvAuthorize } from 'univapay-client-sdk';

const tokenResponseCardDataCvvAuthorize: TokenResponseCardDataCvvAuthorize = {
  enabled: true,
  status: 'successful',
  chargeId: null,
  credentialsId: null,
  currency: 'JPY',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

