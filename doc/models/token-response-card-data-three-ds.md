
# Token Response Card Data Three Ds

Token Response Card Data Three Ds schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseCardDataThreeDs`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Enabled value. |
| `status` | [`TokenResponseCardDataThreeDsStatus \| undefined`](../../doc/models/token-response-card-data-three-ds-status.md) | Optional | Token Response Card Data Three Ds Status schema. |
| `redirectEndpoint` | `string \| null \| undefined` | Optional | Redirect endpoint URL. |
| `redirectId` | `string \| null \| undefined` | Optional | Redirect identifier. |
| `exempted` | `boolean \| undefined` | Optional | Indicates if the 3DS check was exempted. When creating charge 3DS check will not be required. |
| `error` | [`PaymentError \| null \| undefined`](../../doc/models/payment-error.md) | Optional | Payment error details, or null if successful. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TokenResponseCardDataThreeDs,
  TokenResponseCardDataThreeDsStatus,
} from 'univapay-client-sdk';

const tokenResponseCardDataThreeDs: TokenResponseCardDataThreeDs = {
  enabled: true,
  status: TokenResponseCardDataThreeDsStatus.Successful,
  redirectEndpoint: null,
  redirectId: null,
  exempted: false,
  error: null,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

