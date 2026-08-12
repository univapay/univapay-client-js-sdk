
# Charge List

Paginated list of charges.

*This model accepts additional fields of type unknown.*

## Structure

`ChargeList`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `items` | [`Charge[] \| undefined`](../../doc/models/charge.md) | Optional | List of resources. |
| `hasMore` | `boolean \| undefined` | Optional | Whether more results are available. |
| `totalHits` | `number \| undefined` | Optional | Total number of matching resources. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  ChargeList,
  ChargeMode,
  ChargeStatus,
  ChargeTransactionTokenType,
} from 'univapay-client-sdk';

const chargeList: ChargeList = {
  items: [
    {
      id: '11ef32c4-9ea8-169c-a6c8-bfc29867a226',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32c4-9e89-0cac-bd63-17b9a26af61b',
      transactionTokenType: ChargeTransactionTokenType.OneTime,
      subscriptionId: '00002470-0000-0000-0000-000000000000',
      requestedAmount: 1000,
      requestedCurrency: 'JPY',
      requestedAmountFormatted: 1000,
      chargedAmount: 1000,
      chargedCurrency: 'JPY',
      chargedAmountFormatted: 1000,
      onlyDirectCurrency: false,
      status: ChargeStatus.Successful,
      error: {
        code: 24,
        message: 'message4',
        detail: 'detail0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      metadata: {
        orderId: 'ORD-2001',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-25T07:29:12.854865Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    },
    {
      id: '11ef32c3-3cfe-3bc0-abed-0bb96f792078',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32c3-3cdd-df92-9dce-c346b9fdf088',
      transactionTokenType: ChargeTransactionTokenType.Recurring,
      subscriptionId: '00002470-0000-0000-0000-000000000000',
      requestedAmount: 1250,
      requestedCurrency: 'USD',
      requestedAmountFormatted: 12.5,
      chargedAmount: 1250,
      chargedCurrency: 'USD',
      chargedAmountFormatted: 12.5,
      onlyDirectCurrency: false,
      status: ChargeStatus.Successful,
      error: {
        code: 24,
        message: 'message4',
        detail: 'detail0',
        additionalProperties: {
          'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
        },
      },
      metadata: {
        orderId: 'ORD-2002',
        univapayName: 'univapay-name8',
        univapayPhoneNumber: 'univapay-phone-number2',
        additionalProperties: {
          'exampleAdditionalProperty': 'String4'
        },
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-25T07:19:19.507637Z',
      additionalProperties: {
        'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
      },
    }
  ],
  hasMore: false,
  totalHits: 2,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

