/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Merchant transaction notification settings. */
export interface MerchantWebhookUserTransactionsConfiguration {
  /** Enables merchant transaction notifications. */
  enabled?: boolean | null;
  /** Sends transaction notifications to the customer. */
  notifyCustomer?: boolean | null;
  /** Sends notifications for test-mode events. */
  notifyOnTest?: boolean | null;
  /** Sends notifications when a recurring token is created. */
  notifyOnRecurringTokenCreation?: boolean | null;
  /** Sends notifications when recurring-token CVV confirmation fails. */
  notifyOnRecurringTokenCvvFailed?: boolean | null;
  /** Sends notifications after repeated webhook delivery failures. */
  notifyOnWebhookFailure?: boolean | null;
  /** Sends notifications when webhook delivery is disabled. */
  notifyOnWebhookDisabled?: boolean | null;
  /** Sends merchant notifications for failed transactions. */
  notifyUserOnFailedTransactions?: boolean | null;
  /** Sends customer notifications for failed transactions. */
  notifyCustomerOnFailedTransactions?: boolean | null;
  /** Sends merchant notifications with convenience-store payment instructions. */
  notifyUserOnConvenienceInstructions?: boolean | null;
  /** Sends notifications for subscription lifecycle events. */
  notifyOnSubscriptions?: boolean | null;
  /** Sends notifications for authorization-only charges. */
  notifyOnAuthorizations?: boolean | null;
  /** Sends notifications for CVV authorization events. */
  notifyOnCvvAuthorizations?: boolean | null;
  /** Sends notifications when charges are canceled. */
  notifyOnCancels?: boolean | null;
  /** Includes customer self-service links in supported notifications. */
  customerReferLinkEnabled?: boolean | null;
  /** Sends notifications when convenience payments expire. */
  notifyOnConvenienceExpiry?: boolean | null;
  /** Sends notifications when recurring tokens are created through 3-D Secure. */
  notifyOnRecurringTokenCreationWithThreeDs?: boolean | null;
  /** Sends notifications for chargeback events. */
  notifyOnChargebacks?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookUserTransactionsConfigurationSchema: Schema<MerchantWebhookUserTransactionsConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    notifyCustomer: ['notify_customer', optional(nullable(boolean()))],
    notifyOnTest: ['notify_on_test', optional(nullable(boolean()))],
    notifyOnRecurringTokenCreation: [
      'notify_on_recurring_token_creation',
      optional(nullable(boolean())),
    ],
    notifyOnRecurringTokenCvvFailed: [
      'notify_on_recurring_token_cvv_failed',
      optional(nullable(boolean())),
    ],
    notifyOnWebhookFailure: [
      'notify_on_webhook_failure',
      optional(nullable(boolean())),
    ],
    notifyOnWebhookDisabled: [
      'notify_on_webhook_disabled',
      optional(nullable(boolean())),
    ],
    notifyUserOnFailedTransactions: [
      'notify_user_on_failed_transactions',
      optional(nullable(boolean())),
    ],
    notifyCustomerOnFailedTransactions: [
      'notify_customer_on_failed_transactions',
      optional(nullable(boolean())),
    ],
    notifyUserOnConvenienceInstructions: [
      'notify_user_on_convenience_instructions',
      optional(nullable(boolean())),
    ],
    notifyOnSubscriptions: [
      'notify_on_subscriptions',
      optional(nullable(boolean())),
    ],
    notifyOnAuthorizations: [
      'notify_on_authorizations',
      optional(nullable(boolean())),
    ],
    notifyOnCvvAuthorizations: [
      'notify_on_cvv_authorizations',
      optional(nullable(boolean())),
    ],
    notifyOnCancels: ['notify_on_cancels', optional(nullable(boolean()))],
    customerReferLinkEnabled: [
      'customer_refer_link_enabled',
      optional(nullable(boolean())),
    ],
    notifyOnConvenienceExpiry: [
      'notify_on_convenience_expiry',
      optional(nullable(boolean())),
    ],
    notifyOnRecurringTokenCreationWithThreeDs: [
      'notify_on_recurring_token_creation_with_three_ds',
      optional(nullable(boolean())),
    ],
    notifyOnChargebacks: [
      'notify_on_chargebacks',
      optional(nullable(boolean())),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
