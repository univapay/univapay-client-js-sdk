/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Bank transfer payment settings. */
export interface MerchantWebhookBankTransferConfiguration {
  /** Enables bank transfer payments. */
  enabled?: boolean | null;
  /** Requires the received deposit amount to exactly match the charge amount. */
  matchAmount?: boolean | null;
  /** ISO-8601 duration before the charge expires. */
  expiration?: string | null;
  /** Threshold for provisioning additional virtual bank accounts. */
  virtualBankAccountsThreshold?: number | null;
  /** Number of virtual bank accounts fetched per replenishment batch. */
  virtualBankAccountsFetchCount?: number | null;
  /** Default ISO-8601 extension period applied to eligible charges. */
  defaultExtensionPeriod?: string | null;
  /** Maximum ISO-8601 extension period allowed for a charge. */
  maximumExtensionPeriod?: string | null;
  /** Automatically extends eligible bank transfer charges. */
  automaticExtensionEnabled?: boolean | null;
  /** Sends notifications when a bank transfer charge is created. */
  chargeRequestNotificationEnabled?: boolean | null;
  /** Sends notifications when a bank transfer charge is canceled. */
  chargeRequestCanceledNotificationEnabled?: boolean | null;
  /** Sends notifications when a bank transfer charge expires. */
  chargeExpiredNotificationEnabled?: boolean | null;
  /** Sends notifications when a deposit is received. */
  depositReceivedNotificationEnabled?: boolean | null;
  /** Sends notifications when a deposit is below the expected amount. */
  depositInsufficientNotificationEnabled?: boolean | null;
  /** Sends notifications when a deposit exceeds the expected amount. */
  depositExceededNotificationEnabled?: boolean | null;
  /** Sends notifications when a bank transfer charge is extended. */
  extensionNotificationEnabled?: boolean | null;
  /** ISO-8601 lead time for payment reminder notifications. */
  remindNotificationPeriod?: string | null;
  /** Sends reminder notifications before bank transfer expiry. */
  remindNotificationEnabled?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookBankTransferConfigurationSchema: Schema<MerchantWebhookBankTransferConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    matchAmount: ['match_amount', optional(nullable(boolean()))],
    expiration: ['expiration', optional(nullable(string()))],
    virtualBankAccountsThreshold: [
      'virtual_bank_accounts_threshold',
      optional(nullable(number())),
    ],
    virtualBankAccountsFetchCount: [
      'virtual_bank_accounts_fetch_count',
      optional(nullable(number())),
    ],
    defaultExtensionPeriod: [
      'default_extension_period',
      optional(nullable(string())),
    ],
    maximumExtensionPeriod: [
      'maximum_extension_period',
      optional(nullable(string())),
    ],
    automaticExtensionEnabled: [
      'automatic_extension_enabled',
      optional(nullable(boolean())),
    ],
    chargeRequestNotificationEnabled: [
      'charge_request_notification_enabled',
      optional(nullable(boolean())),
    ],
    chargeRequestCanceledNotificationEnabled: [
      'charge_request_canceled_notification_enabled',
      optional(nullable(boolean())),
    ],
    chargeExpiredNotificationEnabled: [
      'charge_expired_notification_enabled',
      optional(nullable(boolean())),
    ],
    depositReceivedNotificationEnabled: [
      'deposit_received_notification_enabled',
      optional(nullable(boolean())),
    ],
    depositInsufficientNotificationEnabled: [
      'deposit_insufficient_notification_enabled',
      optional(nullable(boolean())),
    ],
    depositExceededNotificationEnabled: [
      'deposit_exceeded_notification_enabled',
      optional(nullable(boolean())),
    ],
    extensionNotificationEnabled: [
      'extension_notification_enabled',
      optional(nullable(boolean())),
    ],
    remindNotificationPeriod: [
      'remind_notification_period',
      optional(nullable(string())),
    ],
    remindNotificationEnabled: [
      'remind_notification_enabled',
      optional(nullable(boolean())),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
