
# Expiration Time Shift

Time-of-day override applied when calculating expirations, shared by convenience-store and bank-transfer configuration.

*This model accepts additional fields of type unknown.*

## Structure

`ExpirationTimeShift`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `value` | `string \| undefined` | Optional | ISO-8601 offset time (HH:mm:ssXXX) that overrides the expiration cutoff. Omitted entirely when no override is configured. |
| `enabled` | `boolean \| undefined` | Optional | Whether the time-of-day override is applied. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ExpirationTimeShift } from 'univapay-client-sdk';

const expirationTimeShift: ExpirationTimeShift = {
  value: '23:59:59+09:00',
  enabled: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

