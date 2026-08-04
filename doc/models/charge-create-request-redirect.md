
# Charge Create Request Redirect

Charge Create Request Redirect schema.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeCreateRequestRedirect`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `endpoint` | `string \| undefined` | Optional | URL to redirect the customer to after payment completion. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeCreateRequestRedirect } from 'univapay-client-sdk';

const chargeCreateRequestRedirect: ChargeCreateRequestRedirect = {
  endpoint: 'endpoint8',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

