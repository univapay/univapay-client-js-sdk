
# Charge Three Ds

Charge Three Ds schema.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeThreeDs`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `redirectEndpoint` | `string \| undefined` | Optional | Redirect endpoint URL. |
| `mode` | `string \| undefined` | Optional | Processing mode for the resource. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeThreeDs } from 'univapay-client-sdk';

const chargeThreeDs: ChargeThreeDs = {
  redirectEndpoint: 'redirect_endpoint0',
  mode: 'mode6',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

