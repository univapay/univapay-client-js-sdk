
# Restrict Ip After Failed Charge Config

IP restriction policy applied after repeated failed charges.

*This model accepts additional fields of type unknown.*

## Structure

`RestrictIpAfterFailedChargeConfig`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables temporary IP restrictions after repeated failures. |
| `count` | `number \| null \| undefined` | Optional | Number of failed charges allowed before restriction starts. |
| `cooldown` | `string \| null \| undefined` | Optional | ISO-8601 duration that the IP restriction remains active. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { RestrictIpAfterFailedChargeConfig } from 'univapay-client-sdk';

const restrictIpAfterFailedChargeConfig: RestrictIpAfterFailedChargeConfig = {
  enabled: true,
  count: 5,
  cooldown: 'PT1H',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

