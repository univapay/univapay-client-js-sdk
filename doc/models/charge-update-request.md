
# Charge Update Request

Request payload for updating charge metadata.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeUpdateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ChargeUpdateRequest } from 'univapay-client-sdk';

const chargeUpdateRequest: ChargeUpdateRequest = {
  metadata: {
    orderId: '12347',
    univapayName: 'univapay-name8',
    univapayPhoneNumber: 'univapay-phone-number2',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

