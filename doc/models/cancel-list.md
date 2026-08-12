
# Cancel List

Paginated list of cancels.

*This model accepts additional fields of type unknown.*

## Structure

`CancelList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`Cancel[] \| undefined`](../../doc/models/cancel.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CancelList, CancelStatus, ChargeMode } from 'univapay-client-sdk';

const cancelList: CancelList = {
  items: [
    {
      id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      status: CancelStatus.Successful,
      error: {
        code: 24,
        message: 'message4',
        detail: 'detail0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      metadata: {
        orderId: 'ORD-987',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-09T07:35:50.000000Z',
      updatedOn: '2026-04-09T07:36:00.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: 'b2c3d4e5-f6a7-8901-bcde-f23456789012',
      chargeId: '7fac5f6d-7a1b-51e4-b5f2-1f2ad6f95fa9',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      status: CancelStatus.Successful,
      error: {
        code: 24,
        message: 'message4',
        detail: 'detail0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      metadata: {
        orderId: 'ORD-988',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-10T10:00:00.000000Z',
      updatedOn: '2026-04-10T10:00:12.000000Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

