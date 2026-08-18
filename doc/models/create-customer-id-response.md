
# Create Customer Id Response

Response payload returned after deriving a deterministic customer ID.

*This model accepts additional fields of type unknown.*

## Structure

`CreateCustomerIdResponse`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customerId` | `string \| undefined` | Optional | Deterministic UUID derived from the store and the supplied local `customer_id`. Identical for repeated calls with the same inputs. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CreateCustomerIdResponse } from 'univapay-client-sdk';

const createCustomerIdResponse: CreateCustomerIdResponse = {
  customerId: '8a3f1b8e-2c1a-4b7a-9c2e-6f6b6f6e2b10',
};
```

