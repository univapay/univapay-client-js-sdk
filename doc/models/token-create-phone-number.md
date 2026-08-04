
# Token Create Phone Number

Token Create Phone Number schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreatePhoneNumber`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `countryCode` | `string` | Required | Country code as string (e.g., '1' or '81'). |
| `localNumber` | `string` | Required | Local phone number.<br><br>**Constraints**: *Maximum Length*: `15` |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreatePhoneNumber } from 'univapay-client-sdk';

const tokenCreatePhoneNumber: TokenCreatePhoneNumber = {
  countryCode: '81',
  localNumber: '08012341234',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

