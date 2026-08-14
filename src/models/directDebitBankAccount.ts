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
import {
  DirectDebitBankAccountStatus,
  directDebitBankAccountStatusSchema,
} from './directDebitBankAccountStatus.js';
import {
  DirectDebitBankAccountType,
  directDebitBankAccountTypeSchema,
} from './directDebitBankAccountType.js';
import {
  DirectDebitRegistrationOrigin,
  directDebitRegistrationOriginSchema,
} from './directDebitRegistrationOrigin.js';

/** A consumer bank account registered for direct debit. */
export interface DirectDebitBankAccount {
  /** Unique identifier of a direct debit bank account (銀行口座ID). */
  id?: string;
  /** Identifier of the merchant in the legacy direct debit system. */
  legacyStoreId?: string;
  /** The merchant that owns this bank account. */
  merchantId?: string;
  /** The merchant's own membership number for the consumer (会員番号). Alphanumeric. */
  userNumber?: string;
  /** Four-digit code identifying the consumer's bank (銀行コード). */
  bankCode?: string;
  /** Bank name in half-width katakana (銀行名). */
  bankName?: string;
  /** Three-digit code identifying the bank branch (支店コード). */
  branchCode?: string;
  /** Deposit account type (預金種類) — `regular` (普通), `current` (当座), `savings` (貯蓄) or `others` (その他). */
  bankAccountType?: DirectDebitBankAccountType;
  /** Account holder name (口座名義), in half-width katakana. Full-width characters are rejected by the bank. */
  bankAccountName?: string;
  /** Seven-digit account number (口座番号). */
  bankAccountNumber?: string;
  /** Where the bank account was registered from — `merchant_console` for the merchant dashboard, `anywhere` otherwise. */
  registrationOrigin?: DirectDebitRegistrationOrigin;
  /** Bank account state (有効・無効・登録失敗). Only an `active` account can have transfers registered against it. `registration_failed` means the bank rejected the account details. */
  status?: DirectDebitBankAccountStatus;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankAccountSchema: Schema<DirectDebitBankAccount> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    legacyStoreId: ['legacy_store_id', optional(string())],
    merchantId: ['merchant_id', optional(string())],
    userNumber: ['user_number', optional(string())],
    bankCode: ['bank_code', optional(string())],
    bankName: ['bank_name', optional(string())],
    branchCode: ['branch_code', optional(string())],
    bankAccountType: [
      'bank_account_type',
      optional(directDebitBankAccountTypeSchema),
    ],
    bankAccountName: ['bank_account_name', optional(string())],
    bankAccountNumber: ['bank_account_number', optional(string())],
    registrationOrigin: [
      'registration_origin',
      optional(directDebitRegistrationOriginSchema),
    ],
    status: ['status', optional(directDebitBankAccountStatusSchema)],
    createdOn: ['created_on', optional(string())],
    updatedOn: ['updated_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
