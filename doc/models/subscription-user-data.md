
# Subscription User Data

Customer-facing payment method summary data.

*This model accepts additional fields of type unknown.*

## Structure

`SubscriptionUserData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `type` | `string \| undefined` | Optional | Type of the resource. |
| `cardholderName` | `string \| null \| undefined` | Optional | Cardholder name value. |
| `email` | `string \| null \| undefined` | Optional | Customer email address. |
| `brand` | `string \| null \| undefined` | Optional | Brand or network name. |
| `gateway` | `string \| null \| undefined` | Optional | Gateway identifier. |
| `serviceProvider` | `string \| null \| undefined` | Optional | Service provider identifier. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { SubscriptionUserData } from 'univapay-client-sdk';

const subscriptionUserData: SubscriptionUserData = {
};
```

