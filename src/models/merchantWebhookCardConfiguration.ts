/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Card payment settings. */
export interface MerchantWebhookCardConfiguration {
  /** Enables card payments. */
  enabled?: boolean | null;
  /** Allows debit cards for payment flows. */
  debitEnabled?: boolean | null;
  /** Allows prepaid cards for payment flows. */
  prepaidEnabled?: boolean | null;
  /** Allows authorization-only flows for debit cards. */
  debitAuthorizationEnabled?: boolean | null;
  /** Allows authorization-only flows for prepaid cards. */
  prepaidAuthorizationEnabled?: boolean | null;
  /** Card brands rejected by merchant policy. */
  forbiddenCardBrands?: string[] | null;
  /** Source IP country codes allowed for card payments. */
  allowedCountriesByIp?: string[] | null;
  /** Allows cards issued outside the primary operating country. */
  foreignCardsAllowed?: boolean | null;
  /** Rejects a card charge when the same card was previously used with a different email address. */
  failOnNewEmail?: boolean | null;
  /** Maximum number of cards allowed per customer context. */
  cardLimit?: number | null;
  /** Allows card flows without providing a CVV. */
  allowEmptyCvv?: boolean | null;
  /** Limits card processing to direct-settlement currencies only. */
  onlyDirectCurrency?: boolean | null;
  /** Requires 3-D Secure for eligible card flows. */
  threeDsRequired?: boolean | null;
  /** Requires billing address data when running 3-D Secure. */
  threeDsAddressRequired?: boolean | null;
  /** Allows privileged callers to request 3-D Secure skip mode. */
  threeDsSkipEnabled?: boolean | null;
  /** Allows direct card token creation without hosted capture flows. */
  allowDirectTokenCreation?: boolean | null;
  /** Requires a phone number when running 3-D Secure. */
  threeDsPhoneNumberRequired?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookCardConfigurationSchema: Schema<MerchantWebhookCardConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    debitEnabled: ['debit_enabled', optional(nullable(boolean()))],
    prepaidEnabled: ['prepaid_enabled', optional(nullable(boolean()))],
    debitAuthorizationEnabled: [
      'debit_authorization_enabled',
      optional(nullable(boolean())),
    ],
    prepaidAuthorizationEnabled: [
      'prepaid_authorization_enabled',
      optional(nullable(boolean())),
    ],
    forbiddenCardBrands: [
      'forbidden_card_brands',
      optional(nullable(array(string()))),
    ],
    allowedCountriesByIp: [
      'allowed_countries_by_ip',
      optional(nullable(array(string()))),
    ],
    foreignCardsAllowed: [
      'foreign_cards_allowed',
      optional(nullable(boolean())),
    ],
    failOnNewEmail: ['fail_on_new_email', optional(nullable(boolean()))],
    cardLimit: ['card_limit', optional(nullable(number()))],
    allowEmptyCvv: ['allow_empty_cvv', optional(nullable(boolean()))],
    onlyDirectCurrency: ['only_direct_currency', optional(nullable(boolean()))],
    threeDsRequired: ['three_ds_required', optional(nullable(boolean()))],
    threeDsAddressRequired: [
      'three_ds_address_required',
      optional(nullable(boolean())),
    ],
    threeDsSkipEnabled: [
      'three_ds_skip_enabled',
      optional(nullable(boolean())),
    ],
    allowDirectTokenCreation: [
      'allow_direct_token_creation',
      optional(nullable(boolean())),
    ],
    threeDsPhoneNumberRequired: [
      'three_ds_phone_number_required',
      optional(nullable(boolean())),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
