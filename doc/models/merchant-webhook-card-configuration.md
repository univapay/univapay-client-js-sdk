
# Merchant Webhook Card Configuration

Card payment settings.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookCardConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables card payments. |
| `debitEnabled` | `boolean \| null \| undefined` | Optional | Allows debit cards for payment flows. |
| `prepaidEnabled` | `boolean \| null \| undefined` | Optional | Allows prepaid cards for payment flows. |
| `debitAuthorizationEnabled` | `boolean \| null \| undefined` | Optional | Allows authorization-only flows for debit cards. |
| `prepaidAuthorizationEnabled` | `boolean \| null \| undefined` | Optional | Allows authorization-only flows for prepaid cards. |
| `forbiddenCardBrands` | `string[] \| null \| undefined` | Optional | Card brands rejected by merchant policy. |
| `allowedCountriesByIp` | `string[] \| null \| undefined` | Optional | Source IP country codes allowed for card payments. |
| `foreignCardsAllowed` | `boolean \| null \| undefined` | Optional | Allows cards issued outside the primary operating country. |
| `failOnNewEmail` | `boolean \| null \| undefined` | Optional | Rejects card charges from previously unseen customer email addresses. |
| `cardLimit` | `number \| null \| undefined` | Optional | Maximum number of cards allowed per customer context. |
| `allowEmptyCvv` | `boolean \| null \| undefined` | Optional | Allows card flows without providing a CVV. |
| `onlyDirectCurrency` | `boolean \| null \| undefined` | Optional | Limits card processing to direct-settlement currencies only. |
| `threeDsRequired` | `boolean \| null \| undefined` | Optional | Requires 3-D Secure for eligible card flows. |
| `threeDsAddressRequired` | `boolean \| null \| undefined` | Optional | Requires billing address data when running 3-D Secure. |
| `threeDsSkipEnabled` | `boolean \| null \| undefined` | Optional | Allows privileged callers to request 3-D Secure skip mode. |
| `allowDirectTokenCreation` | `boolean \| null \| undefined` | Optional | Allows direct card token creation without hosted capture flows. |
| `threeDsPhoneNumberRequired` | `boolean \| null \| undefined` | Optional | Requires a phone number when running 3-D Secure. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { MerchantWebhookCardConfiguration } from 'univapay-client-sdk';

const merchantWebhookCardConfiguration: MerchantWebhookCardConfiguration = {
  enabled: true,
  debitEnabled: true,
  prepaidEnabled: false,
  debitAuthorizationEnabled: false,
  prepaidAuthorizationEnabled: false,
  foreignCardsAllowed: false,
  threeDsRequired: true,
  allowDirectTokenCreation: false,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

