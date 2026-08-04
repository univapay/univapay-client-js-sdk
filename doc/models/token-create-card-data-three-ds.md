
# Token Create Card Data Three Ds

Token Create Card Data Three Ds schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenCreateCardDataThreeDs`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Enabled value. |
| `redirectEndpoint` | `string \| undefined` | Optional | Redirect endpoint URL. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { TokenCreateCardDataThreeDs } from 'univapay-client-sdk';

const tokenCreateCardDataThreeDs: TokenCreateCardDataThreeDs = {
  enabled: false,
  redirectEndpoint: 'redirect_endpoint0',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

