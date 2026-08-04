
# Token Response Card Data Cvv Authorize Check

Token Response Card Data Cvv Authorize Check schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseCardDataCvvAuthorizeCheck`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `status` | `string \| null \| undefined` | Optional | Current status of the resource. |
| `chargeId` | `string \| null \| undefined` | Optional | Charge identifier. |
| `date` | `string \| null \| undefined` | Optional | Date value. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponseCardDataCvvAuthorizeCheck } from 'univapay-client-sdk';

const tokenResponseCardDataCvvAuthorizeCheck: TokenResponseCardDataCvvAuthorizeCheck = {
  status: 'successful',
  chargeId: null,
  date: '2026-04-09T07:35:50Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

