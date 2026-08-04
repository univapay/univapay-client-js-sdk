
# Charge Redirect

Charge Redirect schema.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeRedirect`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `endpoint` | `string \| undefined` | Optional | Endpoint value. |
| `redirectId` | `string \| undefined` | Optional | Redirect identifier. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeRedirect } from 'univapay-client-sdk';

const chargeRedirect: ChargeRedirect = {
  endpoint: 'endpoint8',
  redirectId: '00001874-0000-0000-0000-000000000000',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

