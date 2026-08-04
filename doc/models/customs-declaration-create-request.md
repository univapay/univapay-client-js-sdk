
# Customs Declaration Create Request

Request body for creating a customs declaration. Backend currently accepts this shape only for WeChat Online and WeChat MPM charges.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationCreateRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `customs` | `string` | Required | WeChat customs authority code used for the declaration. |
| `merchantCustomsNo` | `string` | Required | Merchant customs registration number. |
| `certificateId` | `string` | Required | Customer certificate or passport identifier used by customs. |
| `certificateName` | `string` | Required | Customer name exactly as shown on the certificate. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CustomsDeclarationCreateRequest } from 'univapay-client-sdk';

const customsDeclarationCreateRequest: CustomsDeclarationCreateRequest = {
  customs: 'TOKYO',
  merchantCustomsNo: '1234567890',
  certificateId: 'AB1234567',
  certificateName: 'TARO YAMADA',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

