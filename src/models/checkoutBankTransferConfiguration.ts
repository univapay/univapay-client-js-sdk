/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CheckoutBankTransferMatchAmount,
  checkoutBankTransferMatchAmountSchema,
} from './checkoutBankTransferMatchAmount.js';
import {
  ExpirationTimeShift,
  expirationTimeShiftSchema,
} from './expirationTimeShift.js';

/** Bank transfer (振込) payment settings applied to checkout. */
export interface CheckoutBankTransferConfiguration {
  /** Whether bank transfer payments are enabled. */
  enabled?: boolean;
  /** Deposit-matching policy applied to bank transfer payments. */
  matchAmount?: CheckoutBankTransferMatchAmount;
  /** ISO-8601 duration before a bank transfer payment expires. */
  expiration?: string;
  /** Time-of-day override applied when calculating expirations, shared by convenience-store and bank-transfer configuration. */
  expirationTimeShift?: ExpirationTimeShift;
  /** Number of unused virtual bank accounts that triggers provisioning of additional accounts. */
  virtualBankAccountsThreshold?: number;
  /** Number of virtual bank accounts provisioned per replenishment. */
  virtualBankAccountsFetchCount?: number;
  /** ISO-8601 duration by which a payment deadline is extended by default. */
  defaultExtensionPeriod?: string;
  /** ISO-8601 duration for the maximum allowed extension. */
  maximumExtensionPeriod?: string;
  /** Whether payment deadlines are extended automatically. */
  automaticExtensionEnabled?: boolean;
  /** Whether a notification is sent when a bank transfer charge is requested. */
  chargeRequestNotificationEnabled?: boolean;
  /** Whether a notification is sent when a requested bank transfer charge is canceled. */
  chargeRequestCanceledNotificationEnabled?: boolean;
  /** Whether a notification is sent when a bank transfer charge expires. */
  chargeExpiredNotificationEnabled?: boolean;
  /** Whether a notification is sent when a deposit is received. */
  depositReceivedNotificationEnabled?: boolean;
  /** Whether a notification is sent when a deposit is insufficient. */
  depositInsufficientNotificationEnabled?: boolean;
  /** Whether a notification is sent when a deposit exceeds the requested amount. */
  depositExceededNotificationEnabled?: boolean;
  /** Whether a notification is sent when a payment deadline is extended. */
  extensionNotificationEnabled?: boolean;
  /** ISO-8601 duration before expiration at which a reminder notification is sent. */
  remindNotificationPeriod?: string;
  /** Whether reminder notifications are sent before a payment deadline. */
  remindNotificationEnabled?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutBankTransferConfigurationSchema: Schema<CheckoutBankTransferConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        matchAmount: [
          'match_amount',
          optional(checkoutBankTransferMatchAmountSchema),
        ],
        expiration: ['expiration', optional(string())],
        expirationTimeShift: [
          'expiration_time_shift',
          optional(expirationTimeShiftSchema),
        ],
        virtualBankAccountsThreshold: [
          'virtual_bank_accounts_threshold',
          optional(number()),
        ],
        virtualBankAccountsFetchCount: [
          'virtual_bank_accounts_fetch_count',
          optional(number()),
        ],
        defaultExtensionPeriod: [
          'default_extension_period',
          optional(string()),
        ],
        maximumExtensionPeriod: [
          'maximum_extension_period',
          optional(string()),
        ],
        automaticExtensionEnabled: [
          'automatic_extension_enabled',
          optional(boolean()),
        ],
        chargeRequestNotificationEnabled: [
          'charge_request_notification_enabled',
          optional(boolean()),
        ],
        chargeRequestCanceledNotificationEnabled: [
          'charge_request_canceled_notification_enabled',
          optional(boolean()),
        ],
        chargeExpiredNotificationEnabled: [
          'charge_expired_notification_enabled',
          optional(boolean()),
        ],
        depositReceivedNotificationEnabled: [
          'deposit_received_notification_enabled',
          optional(boolean()),
        ],
        depositInsufficientNotificationEnabled: [
          'deposit_insufficient_notification_enabled',
          optional(boolean()),
        ],
        depositExceededNotificationEnabled: [
          'deposit_exceeded_notification_enabled',
          optional(boolean()),
        ],
        extensionNotificationEnabled: [
          'extension_notification_enabled',
          optional(boolean()),
        ],
        remindNotificationPeriod: [
          'remind_notification_period',
          optional(string()),
        ],
        remindNotificationEnabled: [
          'remind_notification_enabled',
          optional(boolean()),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
