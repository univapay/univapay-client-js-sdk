/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** The key dates for one debit cycle. Use these to work out whether the current month's registration window is still open. */
export interface DirectDebitSchedule {
  /** The date funds are pulled from consumer accounts (指定振替日). */
  merchantBankAccountTransferDate?: string;
  /** The date by which the bank must receive the signed direct debit mandate (振替依頼書到着期限). */
  merchantBankAccountRegistrationDeadline?: string;
  /** The last date transfers can be registered or edited for this cycle (振替データアップロード期限). After this, transfers lock. */
  merchantBankTransferUploadDeadline?: string;
  /** The date transfer results are reflected on the platform (振替結果反映日). */
  platformResultRegistrationDate?: string;
  /** The date collected funds are paid out to the merchant (支払日). */
  platformScheduledPayout?: string;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitScheduleSchema: Schema<DirectDebitSchedule> = typedExpandoObject(
  {
    merchantBankAccountTransferDate: [
      'merchant_bank_account_transfer_date',
      optional(string()),
    ],
    merchantBankAccountRegistrationDeadline: [
      'merchant_bank_account_registration_deadline',
      optional(string()),
    ],
    merchantBankTransferUploadDeadline: [
      'merchant_bank_transfer_upload_deadline',
      optional(string()),
    ],
    platformResultRegistrationDate: [
      'platform_result_registration_date',
      optional(string()),
    ],
    platformScheduledPayout: ['platform_scheduled_payout', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
