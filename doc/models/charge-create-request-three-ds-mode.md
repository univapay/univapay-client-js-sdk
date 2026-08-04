
# Charge Create Request Three Ds Mode

3D-Secure authentication type. App Token Secret is required to use 'skip'.

## Enumeration

`ChargeCreateRequestThreeDsMode`

## Fields

| Name |
|  --- |
| `Normal` |
| `Require` |
| `Force` |
| `Skip` |

## Example

```ts
import { ChargeCreateRequestThreeDsMode } from 'univapay-client-sdk';

const chargeCreateRequestThreeDsMode = ChargeCreateRequestThreeDsMode.Force;
```

