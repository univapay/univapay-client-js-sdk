
# Customs Declaration Webhook Error

Error payload returned when customs declaration processing fails.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationWebhookError`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `code` | `number \| undefined` | Optional | Backend customs declaration error code. |
| `message` | `string \| undefined` | Optional | Human-readable backend error name. |
| `details` | `string \| null \| undefined` | Optional | Optional backend-provided detail string. |
| `others` | [`CustomsDeclarationWebhookOtherError[] \| null \| undefined`](../../doc/models/customs-declaration-webhook-other-error.md) | Optional | Additional nested error records returned by the backend. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CustomsDeclarationWebhookError } from 'univapay-client-sdk';

const customsDeclarationWebhookError: CustomsDeclarationWebhookError = {
  code: 601,
  message: 'There was a processing error',
  details: 'Missing customs registration',
  others: [
    {
      type: 'related_item',
      itemName: 'charge',
    }
  ],
};
```

