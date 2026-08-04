
# Customs Declaration Webhook Declaration

WeChat customs declaration payload returned by the backend formatter.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationWebhookDeclaration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customs` | `string \| undefined` | Optional | WeChat customs authority code. |
| `merchantCustomsNo` | `string \| undefined` | Optional | Merchant customs registration number. |
| `certificateId` | `string \| undefined` | Optional | Customer certificate or passport identifier. |
| `certificateName` | `string \| undefined` | Optional | Customer name as provided to customs. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CustomsDeclarationWebhookDeclaration } from 'univapay-client-sdk';

const customsDeclarationWebhookDeclaration: CustomsDeclarationWebhookDeclaration = {
  customs: 'TOKYO',
  merchantCustomsNo: '1234567890',
  certificateId: 'AB1234567',
  certificateName: 'TARO YAMADA',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

