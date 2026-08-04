
# Customs Declaration Webhook Other Error

Nested customs-processing error entry returned in `others`.

*This model accepts additional fields of type unknown.*

## Structure

`CustomsDeclarationWebhookOtherError`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `type` | `string \| undefined` | Optional | Backend other-error type. |
| `credentialsId` | `string \| null \| undefined` | Optional | Gateway credentials involved in the error when applicable. |
| `message` | `string[] \| null \| undefined` | Optional | Additional reason values for `not_selected_reasons`. |
| `itemName` | `string \| null \| undefined` | Optional | Related item name for `related_item`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CustomsDeclarationWebhookOtherError } from 'univapay-client-sdk';

const customsDeclarationWebhookOtherError: CustomsDeclarationWebhookOtherError = {
  type: 'related_item',
  credentialsId: '00000b8c-0000-0000-0000-000000000000',
  message: [
    'message4',
    'message3'
  ],
  itemName: 'charge',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

