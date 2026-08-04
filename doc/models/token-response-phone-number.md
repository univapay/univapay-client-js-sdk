
# Token Response Phone Number

Token Response Phone Number schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponsePhoneNumber`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `countryCode` | `number \| undefined` | Optional | Returned as an integer in the response. |
| `localNumber` | `string \| undefined` | Optional | Local phone number. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenResponsePhoneNumber } from 'univapay-client-sdk';

const tokenResponsePhoneNumber: TokenResponsePhoneNumber = {
  countryCode: 81,
  localNumber: '08012341234',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

