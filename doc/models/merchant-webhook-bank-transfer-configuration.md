
# Merchant Webhook Bank Transfer Configuration

Bank transfer payment settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookBankTransferConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables bank transfer payments. |
| `matchAmount` | `boolean \| null \| undefined` | Optional | Requires the received deposit amount to exactly match the charge amount. |
| `expiration` | `string \| null \| undefined` | Optional | ISO-8601 duration before the charge expires. |
| `virtualBankAccountsThreshold` | `number \| null \| undefined` | Optional | Threshold for provisioning additional virtual bank accounts. |
| `virtualBankAccountsFetchCount` | `number \| null \| undefined` | Optional | Number of virtual bank accounts fetched per replenishment batch. |
| `defaultExtensionPeriod` | `string \| null \| undefined` | Optional | Default ISO-8601 extension period applied to eligible charges. |
| `maximumExtensionPeriod` | `string \| null \| undefined` | Optional | Maximum ISO-8601 extension period allowed for a charge. |
| `automaticExtensionEnabled` | `boolean \| null \| undefined` | Optional | Automatically extends eligible bank transfer charges. |
| `chargeRequestNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a bank transfer charge is created. |
| `chargeRequestCanceledNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a bank transfer charge is canceled. |
| `chargeExpiredNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a bank transfer charge expires. |
| `depositReceivedNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a deposit is received. |
| `depositInsufficientNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a deposit is below the expected amount. |
| `depositExceededNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a deposit exceeds the expected amount. |
| `extensionNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends notifications when a bank transfer charge is extended. |
| `remindNotificationPeriod` | `string \| null \| undefined` | Optional | ISO-8601 lead time for payment reminder notifications. |
| `remindNotificationEnabled` | `boolean \| null \| undefined` | Optional | Sends reminder notifications before bank transfer expiry. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookBankTransferConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookBankTransferConfiguration: MerchantWebhookBankTransferConfiguration = {
  enabled: true,
  matchAmount: true,
  expiration: 'P7D',
  virtualBankAccountsThreshold: 50,
  virtualBankAccountsFetchCount: 25,
  defaultExtensionPeriod: 'P3D',
  maximumExtensionPeriod: 'P30D',
  automaticExtensionEnabled: true,
  chargeRequestNotificationEnabled: true,
  depositReceivedNotificationEnabled: true,
  remindNotificationPeriod: 'P2D',
  remindNotificationEnabled: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

