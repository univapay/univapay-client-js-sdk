
# Customs Declaration Webhook Result

Result payload returned by the customs declaration formatter.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationWebhookResult`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `approvingAuthority` | `string \| null \| undefined` | Optional | Customs authority that approved the declaration. |
| `tradeId` | `string \| null \| undefined` | Optional | Gateway trade identifier. |
| `transactionId` | `string \| null \| undefined` | Optional | Gateway transaction identifier for customs. |
| `chargeTransactionId` | `string \| null \| undefined` | Optional | Gateway charge transaction identifier linked to the declaration. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CustomsDeclarationWebhookResult } from 'univapay-client-sdk';

const customsDeclarationWebhookResult: CustomsDeclarationWebhookResult = {
  approvingAuthority: 'TOKYO',
  tradeId: 'wx_trade_12345',
  transactionId: 'wx_txn_12345',
  chargeTransactionId: 'wx_charge_12345',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

