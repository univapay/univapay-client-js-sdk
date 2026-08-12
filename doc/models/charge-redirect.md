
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
};
```

