/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Which direct debit email notifications the merchant has opted into. */
export interface DirectDebitNotificationConfiguration {
  /** Notify when the deadline for the bank to receive the signed mandate approaches (郵送期限の通知). */
  notifyDeadlineMailing?: boolean;
  /** Notify when the transfer registration cutoff approaches (締切日の通知). */
  notifyDeadlineDebit?: boolean;
  /** Notify when transfer results are reflected (振替結果の通知). */
  notifyDebitUpdate?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitNotificationConfigurationSchema: Schema<DirectDebitNotificationConfiguration> = typedExpandoObject(
  {
    notifyDeadlineMailing: ['notify_deadline_mailing', optional(boolean())],
    notifyDeadlineDebit: ['notify_deadline_debit', optional(boolean())],
    notifyDebitUpdate: ['notify_debit_update', optional(boolean())],
  },
  'additionalProperties',
  optional(unknown())
);
