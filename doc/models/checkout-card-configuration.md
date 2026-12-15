
# Checkout Card Configuration

Card payment settings applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutCardConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| undefined` | Optional | Whether card payments are enabled. |
| `debitEnabled` | `boolean \| undefined` | Optional | Whether debit cards are allowed. |
| `prepaidEnabled` | `boolean \| undefined` | Optional | Whether prepaid cards are allowed. |
| `debitAuthorizationEnabled` | `boolean \| undefined` | Optional | Whether authorization-only flows are allowed for debit cards. |
| `prepaidAuthorizationEnabled` | `boolean \| undefined` | Optional | Whether authorization-only flows are allowed for prepaid cards. |
| `onlyDirectCurrency` | `boolean \| undefined` | Optional | Whether card processing is restricted to direct-settlement currencies. |
| `forbiddenCardBrands` | `string[] \| null \| undefined` | Optional | Card brands rejected by merchant policy. Common values include `visa`, `mastercard`, `american_express`, `maestro`, `discover`, `jcb`, `diners_club`, `private_label`, and `unionpay`; gateway-specific brands the platform cannot map appear as `unmapped_<raw value>`. `null` when no brand is forbidden. |
| `allowedCountriesByIp` | `string[] \| null \| undefined` | Optional | ISO 3166-1 alpha-2 country codes allowed to originate card payments by IP geolocation. `null` when unrestricted. |
| `foreignCardsAllowed` | `boolean \| undefined` | Optional | Whether cards issued outside the primary operating country are allowed. |
| `failOnNewEmail` | `boolean \| null \| undefined` | Optional | Whether to reject a card charge when the same card was previously used with a different email address. `null` when not configured. |
| `cardLimit` | [`CardLimit \| null \| undefined`](../../doc/models/card-limit.md) | Optional | Per-card spending limit. `null` when no limit is configured. |
| `allowEmptyCvv` | `boolean \| null \| undefined` | Optional | Whether card flows may proceed without a CVV. `null` when not configured. |
| `allowDirectTokenCreation` | `boolean \| undefined` | Optional | Whether direct card token creation is allowed without a hosted capture flow. |
| `threeDsRequired` | `boolean \| undefined` | Optional | Whether 3-D Secure is required for eligible card flows. |
| `threeDsAddressRequired` | `boolean \| undefined` | Optional | Whether billing address data is required when running 3-D Secure. |
| `threeDsSkipEnabled` | `boolean \| undefined` | Optional | Whether privileged callers may request a 3-D Secure skip. |
| `threeDsPhoneNumberRequired` | `boolean \| undefined` | Optional | Whether a phone number is required when running 3-D Secure. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutCardConfiguration } from 'univapay-client-sdk';

const checkoutCardConfiguration: CheckoutCardConfiguration = {
  enabled: true,
  debitEnabled: true,
  prepaidEnabled: true,
  debitAuthorizationEnabled: false,
  prepaidAuthorizationEnabled: false,
  onlyDirectCurrency: false,
  foreignCardsAllowed: true,
  allowDirectTokenCreation: true,
  threeDsRequired: false,
  threeDsAddressRequired: false,
  threeDsSkipEnabled: false,
  threeDsPhoneNumberRequired: true,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

