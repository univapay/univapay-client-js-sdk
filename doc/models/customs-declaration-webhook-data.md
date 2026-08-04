
# Customs Declaration Webhook Data

Customs declaration payload delivered in `customs_declaration_finished` webhooks. Platform-level deliveries may include `platform_id` and `updated_on`.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationWebhookData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string \| undefined` | Optional | Customs declaration identifier. |
| `chargeId` | `string \| undefined` | Optional | Charge identifier associated with the declaration. |
| `merchantId` | `string \| undefined` | Optional | Merchant identifier. |
| `storeId` | `string \| undefined` | Optional | Store identifier. |
| `platformId` | `string \| null \| undefined` | Optional | Platform identifier, included on platform-level deliveries. |
| `mode` | `string \| undefined` | Optional | Processing mode. |
| `gateway` | `string \| undefined` | Optional | Gateway that processed the declaration. |
| `declaration` | [`CustomsDeclarationWebhookDeclaration \| undefined`](../../doc/models/customs-declaration-webhook-declaration.md) | Optional | WeChat customs declaration payload returned by the backend formatter. |
| `declarationResult` | [`CustomsDeclarationWebhookResult \| null \| undefined`](../../doc/models/customs-declaration-webhook-result.md) | Optional | Result payload returned by the customs declaration formatter. |
| `status` | [`CustomsDeclarationWebhookStatus \| undefined`](../../doc/models/customs-declaration-webhook-status.md) | Optional | Customs declaration status returned by the backend. |
| `error` | [`CustomsDeclarationWebhookError \| null \| undefined`](../../doc/models/customs-declaration-webhook-error.md) | Optional | Error payload returned when customs declaration processing fails. |
| `createdOn` | `string \| undefined` | Optional | Timestamp when the declaration was created. |
| `updatedOn` | `string \| null \| undefined` | Optional | Timestamp when the declaration was last updated, included on platform-level deliveries. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CustomsDeclarationWebhookData,
  CustomsDeclarationWebhookStatus,
} from 'univapay-client-sdk';

const customsDeclarationWebhookData: CustomsDeclarationWebhookData = {
  id: '11ef0000-0000-4000-8000-000000000040',
  chargeId: '11ef0000-0000-4000-8000-000000000001',
  merchantId: '11ef0000-0000-4000-8000-000000000020',
  storeId: '11ef0000-0000-4000-8000-000000000022',
  platformId: '00000082-0000-0000-0000-000000000000',
  mode: 'test',
  gateway: 'wechat_online',
  declaration: {
    customs: 'TOKYO',
    merchantCustomsNo: '1234567890',
    certificateId: 'AB1234567',
    certificateName: 'TARO YAMADA',
  },
  declarationResult: {
    approvingAuthority: 'TOKYO',
    tradeId: 'wx_trade_12345',
    transactionId: 'wx_txn_12345',
    chargeTransactionId: 'wx_charge_12345',
  },
  status: CustomsDeclarationWebhookStatus.Successful,
  error: null,
  createdOn: '2026-04-09T07:35:50.000000Z',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

