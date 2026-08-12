
# Charge Create Request Three Ds

Charge Create Request Three Ds schema.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeCreateRequestThreeDs`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `redirectEndpoint` | `string \| undefined` | Optional | URL to redirect the customer to after 3DS authentication. |
| `mode` | [`ChargeCreateRequestThreeDsMode \| undefined`](../../doc/models/charge-create-request-three-ds-mode.md) | Optional | 3D-Secure authentication type. App Token Secret is required to use 'skip'.<br><br>**Default**: `ChargeCreateRequestThreeDsMode.Normal` |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeCreateRequestThreeDs } from 'univapay-client-sdk';

const chargeCreateRequestThreeDs: ChargeCreateRequestThreeDs = {
};
```

