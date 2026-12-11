
# Charge

Charge resource returned by the payments API.

*This model accepts additional fields of type unknown.*

## Structure

`Charge`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Unique identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `transactionTokenId` | `string \| undefined` | Optional | Transaction token identifier. |
| `transactionTokenType` | [`ChargeTransactionTokenType \| undefined`](../../doc/models/charge-transaction-token-type.md) | Optional | Charge Transaction Token Type schema. |
| `subscriptionId` | `string \| null \| undefined` | Optional | Subscription identifier. |
| `merchantTransactionId` | `string \| null \| undefined` | Optional | Merchant-defined transaction identifier. |
| `requestedAmount` | `number \| undefined` | Optional | Requested amount in the smallest currency unit. |
| `requestedCurrency` | `string \| undefined` | Optional | Requested ISO-4217 currency code. |
| `requestedAmountFormatted` | `number \| undefined` | Optional | Requested amount formatted for display. |
| `chargedAmount` | `number \| null \| undefined` | Optional | Charged amount in the smallest currency unit. |
| `chargedCurrency` | `string \| null \| undefined` | Optional | Charged ISO-4217 currency code. |
| `chargedAmountFormatted` | `number \| null \| undefined` | Optional | Charged amount formatted for display. |
| `feeAmount` | `number \| null \| undefined` | Optional | Fee amount in the smallest currency unit. |
| `feeCurrency` | `string \| null \| undefined` | Optional | Fee ISO-4217 currency code. |
| `feeAmountFormatted` | `number \| null \| undefined` | Optional | Fee amount formatted for display. |
| `onlyDirectCurrency` | `boolean \| undefined` | Optional | Whether only direct currency processing is allowed. |
| `captureAt` | `string \| null \| undefined` | Optional | Timestamp when capture should occur. |
| `descriptor` | `string \| null \| undefined` | Optional | Billing descriptor. |
| `descriptorPhoneNumber` | `string \| null \| undefined` | Optional | Billing descriptor phone number. |
| `status` | [`ChargeStatus \| undefined`](../../doc/models/charge-status.md) | Optional | Charge Status schema. |
| `error` | [`PaymentError \| null \| undefined`](../../doc/models/payment-error.md) | Optional | Payment error details, or null if successful. |
| `metadata` | [`GenericMetadata \| undefined`](../../doc/models/generic-metadata.md) | Optional | A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. |
| `mode` | [`ChargeMode \| undefined`](../../doc/models/charge-mode.md) | Optional | Charge Mode schema. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the resource was created. |
| `merchantName` | `string \| undefined` | Optional | Merchant display name. |
| `storeName` | `string \| undefined` | Optional | Store display name. |
| `redirect` | [`ChargeRedirect \| undefined`](../../doc/models/charge-redirect.md) | Optional | Charge Redirect schema. |
| `threeDs` | [`ChargeThreeDs \| undefined`](../../doc/models/charge-three-ds.md) | Optional | Charge Three Ds schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  Charge,
  ChargeMode,
  ChargeStatus,
  ChargeTransactionTokenType,
} from 'univapay-client-sdk';

const charge: Charge = {
  id: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
  storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
  transactionTokenId: 'af834c88-7a8f-47ac-aee9-0386a0f98b0d',
  transactionTokenType: ChargeTransactionTokenType.OneTime,
  subscriptionId: '11ef0000-0000-4000-8000-000000000001',
  merchantTransactionId: 'ORD-998877',
  requestedAmount: 1000,
  requestedCurrency: 'JPY',
  requestedAmountFormatted: 1000,
  chargedAmount: 1000,
  chargedCurrency: 'JPY',
  chargedAmountFormatted: 1000,
  feeAmount: 30,
  feeCurrency: 'JPY',
  feeAmountFormatted: 30,
  onlyDirectCurrency: false,
  captureAt: '2026-04-09T07:35:50.000000Z',
  descriptor: 'UNIVAPAY TEST',
  descriptorPhoneNumber: '0312345678',
  status: ChargeStatus.Pending,
  error: {
    code: 301,
    message: 'Card number error.',
    detail: 'The provided card number failed validation.',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  metadata: {
    orderId: '12345',
    univapayName: 'String9',
    univapayPhoneNumber: 'String3',
    additionalProperties: {
      'exampleAdditionalProperty': 'String4'
    },
  },
  mode: ChargeMode.Live,
  createdOn: '2026-04-09T07:35:50Z',
  merchantName: 'Test Merchant',
  storeName: 'Tokyo Store',
  redirect: {
    endpoint: 'endpoint8',
    redirectId: '00000316-0000-0000-0000-000000000000',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  threeDs: {
    redirectEndpoint: 'redirect_endpoint8',
    mode: 'mode2',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

