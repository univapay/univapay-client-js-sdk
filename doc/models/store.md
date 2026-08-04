
# Store

Store resource returned by the backend `FullStore` formatter. It combines core store identity with the resolved configuration snapshot used for runtime policy evaluation.

*This model accepts additional fields of type unknown.*

## Structure

`Store`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Store identifier. |
| `name` | `string \| undefined` | Optional | Store display name. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the store was created. |
| `configuration` | [`MerchantWebhookConfiguration \| undefined`](../../doc/models/merchant-webhook-configuration.md) | Optional | Store-scoped configuration snapshot serialized by gyron-payments-api. It uses the same flattened serializer as merchant configuration, but omits `transfer_schedule`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { Store } from 'univapay-client-sdk';

const store: Store = {
  id: '11ef0000-0000-4000-8000-000000000022',
  name: 'Tokyo Store',
  createdOn: '2026-04-09T07:35:50.000000Z',
  configuration: {
    percentFee: 3.6,
    flatFees: [
      null
    ],
    logoUrl: 'logo_url4',
    country: 'JP',
    language: 'ja',
    minimumChargeAmounts: [
      {
        amount: 100,
        currency: 'JPY',
      }
    ],
    maximumChargeAmounts: [
      {
        amount: 100000,
        currency: 'JPY',
      }
    ],
    userTransactionsConfiguration: {
      enabled: true,
      notifyCustomer: true,
      notifyOnWebhookFailure: true,
    },
    cardConfiguration: {
      enabled: true,
      debitEnabled: true,
      prepaidEnabled: false,
      threeDsRequired: true,
    },
    onlineConfiguration: {
      enabled: true,
    },
    bankTransferConfiguration: {
      enabled: true,
      matchAmount: true,
      expiration: 'P7D',
    },
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

