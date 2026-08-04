
# Merchant Webhook User Transactions Configuration

Merchant transaction notification settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookUserTransactionsConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables merchant transaction notifications. |
| `notifyCustomer` | `boolean \| null \| undefined` | Optional | Sends transaction notifications to the customer. |
| `notifyOnTest` | `boolean \| null \| undefined` | Optional | Sends notifications for test-mode events. |
| `notifyOnRecurringTokenCreation` | `boolean \| null \| undefined` | Optional | Sends notifications when a recurring token is created. |
| `notifyOnRecurringTokenCvvFailed` | `boolean \| null \| undefined` | Optional | Sends notifications when recurring-token CVV confirmation fails. |
| `notifyOnWebhookFailure` | `boolean \| null \| undefined` | Optional | Sends notifications after repeated webhook delivery failures. |
| `notifyOnWebhookDisabled` | `boolean \| null \| undefined` | Optional | Sends notifications when webhook delivery is disabled. |
| `notifyUserOnFailedTransactions` | `boolean \| null \| undefined` | Optional | Sends merchant notifications for failed transactions. |
| `notifyCustomerOnFailedTransactions` | `boolean \| null \| undefined` | Optional | Sends customer notifications for failed transactions. |
| `notifyUserOnConvenienceInstructions` | `boolean \| null \| undefined` | Optional | Sends merchant notifications with convenience-store payment instructions. |
| `notifyOnSubscriptions` | `boolean \| null \| undefined` | Optional | Sends notifications for subscription lifecycle events. |
| `notifyOnAuthorizations` | `boolean \| null \| undefined` | Optional | Sends notifications for authorization-only charges. |
| `notifyOnCvvAuthorizations` | `boolean \| null \| undefined` | Optional | Sends notifications for CVV authorization events. |
| `notifyOnCancels` | `boolean \| null \| undefined` | Optional | Sends notifications when charges are canceled. |
| `customerReferLinkEnabled` | `boolean \| null \| undefined` | Optional | Includes customer self-service links in supported notifications. |
| `notifyOnConvenienceExpiry` | `boolean \| null \| undefined` | Optional | Sends notifications when convenience payments expire. |
| `notifyOnRecurringTokenCreationWithThreeDs` | `boolean \| null \| undefined` | Optional | Sends notifications when recurring tokens are created through 3-D Secure. |
| `notifyOnChargebacks` | `boolean \| null \| undefined` | Optional | Sends notifications for chargeback events. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookUserTransactionsConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookUserTransactionsConfiguration: MerchantWebhookUserTransactionsConfiguration = {
  enabled: true,
  notifyCustomer: true,
  notifyOnTest: false,
  notifyOnRecurringTokenCreation: false,
  notifyOnRecurringTokenCvvFailed: false,
  notifyOnWebhookFailure: true,
  notifyOnWebhookDisabled: true,
  notifyOnSubscriptions: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

