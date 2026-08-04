
# Customs Declaration Webhook Callback Extension

Customs-declaration-specific webhook payload extension.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationWebhookCallbackExtension`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `data` | [`CustomsDeclarationWebhookData \| undefined`](../../doc/models/customs-declaration-webhook-data.md) | Optional | Customs declaration payload delivered in `customs_declaration_finished` webhooks. Platform-level deliveries may include `platform_id` and `updated_on`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CustomsDeclarationWebhookCallbackExtension,
  CustomsDeclarationWebhookStatus,
} from 'univapay-client-sdk';

const customsDeclarationWebhookCallbackExtension: CustomsDeclarationWebhookCallbackExtension = {
  data: {
    id: '11ef0000-0000-4000-8000-000000000040',
    chargeId: '11ef0000-0000-4000-8000-000000000001',
    merchantId: '11ef0000-0000-4000-8000-000000000020',
    storeId: '11ef0000-0000-4000-8000-000000000022',
    platformId: '00000550-0000-0000-0000-000000000000',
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
    createdOn: '2026-04-09T07:35:50.000000Z',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

