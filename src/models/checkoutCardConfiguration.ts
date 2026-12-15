/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { CardLimit, cardLimitSchema } from './cardLimit.js';

/** Card payment settings applied to checkout. */
export interface CheckoutCardConfiguration {
  /** Whether card payments are enabled. */
  enabled?: boolean;
  /** Whether debit cards are allowed. */
  debitEnabled?: boolean;
  /** Whether prepaid cards are allowed. */
  prepaidEnabled?: boolean;
  /** Whether authorization-only flows are allowed for debit cards. */
  debitAuthorizationEnabled?: boolean;
  /** Whether authorization-only flows are allowed for prepaid cards. */
  prepaidAuthorizationEnabled?: boolean;
  /** Whether card processing is restricted to direct-settlement currencies. */
  onlyDirectCurrency?: boolean;
  /** Card brands rejected by merchant policy. Common values include `visa`, `mastercard`, `american_express`, `maestro`, `discover`, `jcb`, `diners_club`, `private_label`, and `unionpay`; gateway-specific brands the platform cannot map appear as `unmapped_<raw value>`. `null` when no brand is forbidden. */
  forbiddenCardBrands?: string[] | null;
  /** ISO 3166-1 alpha-2 country codes allowed to originate card payments by IP geolocation. `null` when unrestricted. */
  allowedCountriesByIp?: string[] | null;
  /** Whether cards issued outside the primary operating country are allowed. */
  foreignCardsAllowed?: boolean;
  /** Whether to reject a card charge when the same card was previously used with a different email address. `null` when not configured. */
  failOnNewEmail?: boolean | null;
  /** Per-card spending limit. `null` when no limit is configured. */
  cardLimit?: CardLimit | null;
  /** Whether card flows may proceed without a CVV. `null` when not configured. */
  allowEmptyCvv?: boolean | null;
  /** Whether direct card token creation is allowed without a hosted capture flow. */
  allowDirectTokenCreation?: boolean;
  /** Whether 3-D Secure is required for eligible card flows. */
  threeDsRequired?: boolean;
  /** Whether billing address data is required when running 3-D Secure. */
  threeDsAddressRequired?: boolean;
  /** Whether privileged callers may request a 3-D Secure skip. */
  threeDsSkipEnabled?: boolean;
  /** Whether a phone number is required when running 3-D Secure. */
  threeDsPhoneNumberRequired?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutCardConfigurationSchema: Schema<CheckoutCardConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        debitEnabled: ['debit_enabled', optional(boolean())],
        prepaidEnabled: ['prepaid_enabled', optional(boolean())],
        debitAuthorizationEnabled: [
          'debit_authorization_enabled',
          optional(boolean()),
        ],
        prepaidAuthorizationEnabled: [
          'prepaid_authorization_enabled',
          optional(boolean()),
        ],
        onlyDirectCurrency: ['only_direct_currency', optional(boolean())],
        forbiddenCardBrands: [
          'forbidden_card_brands',
          optional(nullable(array(string()))),
        ],
        allowedCountriesByIp: [
          'allowed_countries_by_ip',
          optional(nullable(array(string()))),
        ],
        foreignCardsAllowed: ['foreign_cards_allowed', optional(boolean())],
        failOnNewEmail: ['fail_on_new_email', optional(nullable(boolean()))],
        cardLimit: ['card_limit', optional(nullable(cardLimitSchema))],
        allowEmptyCvv: ['allow_empty_cvv', optional(nullable(boolean()))],
        allowDirectTokenCreation: [
          'allow_direct_token_creation',
          optional(boolean()),
        ],
        threeDsRequired: ['three_ds_required', optional(boolean())],
        threeDsAddressRequired: [
          'three_ds_address_required',
          optional(boolean()),
        ],
        threeDsSkipEnabled: ['three_ds_skip_enabled', optional(boolean())],
        threeDsPhoneNumberRequired: [
          'three_ds_phone_number_required',
          optional(boolean()),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
