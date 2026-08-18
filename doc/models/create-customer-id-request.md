
# Create Customer Id Request

Request payload for deriving a deterministic customer ID.

*This model accepts additional fields of type unknown.*

## Structure

`CreateCustomerIdRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customerId` | `string` | Required | The merchant's own local identifier for the customer, used as the seed for a deterministic per-store UUID.<br><br>**Constraints**: *Minimum Length*: `1`, *Maximum Length*: `64` |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CreateCustomerIdRequest } from 'univapay-client-sdk';

const createCustomerIdRequest: CreateCustomerIdRequest = {
  customerId: 'local-customer-1902',
};
```

