
# Direct Debit Notification Configuration

Which direct debit email notifications the merchant has opted into.

*This model accepts additional fields of type unknown.*

## Structure

`DirectDebitNotificationConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `notifyDeadlineMailing` | `boolean \| undefined` | Optional | Notify when the deadline for the bank to receive the signed mandate approaches (郵送期限の通知). |
| `notifyDeadlineDebit` | `boolean \| undefined` | Optional | Notify when the transfer registration cutoff approaches (締切日の通知). |
| `notifyDebitUpdate` | `boolean \| undefined` | Optional | Notify when transfer results are reflected (振替結果の通知). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { DirectDebitNotificationConfiguration } from 'univapay-client-sdk';

const directDebitNotificationConfiguration: DirectDebitNotificationConfiguration = {
  notifyDeadlineMailing: true,
  notifyDeadlineDebit: true,
  notifyDebitUpdate: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

