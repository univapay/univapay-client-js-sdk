
# Customs Declaration Patch Request

Request body for updating a customs declaration. Backend patch handling keeps the original `customs`, `certificate_id`, and `certificate_name` values and only accepts a new `merchant_customs_no`.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationPatchRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantCustomsNo` | `string` | Required | Updated merchant customs registration number. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CustomsDeclarationPatchRequest } from 'univapay-client-sdk';

const customsDeclarationPatchRequest: CustomsDeclarationPatchRequest = {
  merchantCustomsNo: '1234567891',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

