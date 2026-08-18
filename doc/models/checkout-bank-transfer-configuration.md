
# Checkout Bank Transfer Configuration

Bank transfer (振込) payment settings applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutBankTransferConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether bank transfer payments are enabled. |
| `matchAmount` | [`CheckoutBankTransferMatchAmount \| undefined`](../../doc/models/checkout-bank-transfer-match-amount.md) | Optional | Deposit-matching policy applied to bank transfer payments. |
| `expiration` | `string \| undefined` | Optional | ISO-8601 duration before a bank transfer payment expires. |
| `expirationTimeShift` | [`ExpirationTimeShift \| undefined`](../../doc/models/expiration-time-shift.md) | Optional | Time-of-day override applied when calculating expirations, shared by convenience-store and bank-transfer configuration. |
| `virtualBankAccountsThreshold` | `number \| undefined` | Optional | Number of unused virtual bank accounts that triggers provisioning of additional accounts.<br><br>**Constraints**: `>= 0` |
| `virtualBankAccountsFetchCount` | `number \| undefined` | Optional | Number of virtual bank accounts provisioned per replenishment.<br><br>**Constraints**: `>= 1` |
| `defaultExtensionPeriod` | `string \| undefined` | Optional | ISO-8601 duration by which a payment deadline is extended by default. |
| `maximumExtensionPeriod` | `string \| undefined` | Optional | ISO-8601 duration for the maximum allowed extension. |
| `automaticExtensionEnabled` | `boolean \| undefined` | Optional | Whether payment deadlines are extended automatically. |
| `chargeRequestNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a bank transfer charge is requested. |
| `chargeRequestCanceledNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a requested bank transfer charge is canceled. |
| `chargeExpiredNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a bank transfer charge expires. |
| `depositReceivedNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a deposit is received. |
| `depositInsufficientNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a deposit is insufficient. |
| `depositExceededNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a deposit exceeds the requested amount. |
| `extensionNotificationEnabled` | `boolean \| undefined` | Optional | Whether a notification is sent when a payment deadline is extended. |
| `remindNotificationPeriod` | `string \| undefined` | Optional | ISO-8601 duration before expiration at which a reminder notification is sent. |
| `remindNotificationEnabled` | `boolean \| undefined` | Optional | Whether reminder notifications are sent before a payment deadline. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  CheckoutBankTransferConfiguration,
  CheckoutBankTransferMatchAmount,
} from 'univapay-client-sdk';

const checkoutBankTransferConfiguration: CheckoutBankTransferConfiguration = {
  enabled: true,
  matchAmount: CheckoutBankTransferMatchAmount.Disabled,
  expiration: 'PT72H',
  expirationTimeShift: {
    value: 'value4',
    enabled: false,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  virtualBankAccountsThreshold: 5,
  virtualBankAccountsFetchCount: 10,
  defaultExtensionPeriod: 'PT168H',
  maximumExtensionPeriod: 'PT168H',
  automaticExtensionEnabled: false,
  chargeRequestNotificationEnabled: false,
  chargeRequestCanceledNotificationEnabled: false,
  chargeExpiredNotificationEnabled: false,
  depositReceivedNotificationEnabled: false,
  depositInsufficientNotificationEnabled: false,
  depositExceededNotificationEnabled: false,
  extensionNotificationEnabled: false,
  remindNotificationPeriod: 'PT168H',
  remindNotificationEnabled: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

