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
  DirectDebitBankAccountType,
  directDebitBankAccountTypeSchema,
} from './directDebitBankAccountType.js';

/** Request payload for updating a registered bank account. Omitted fields are left unchanged. */
export interface DirectDebitBankAccountUpdateRequest {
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
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankAccountUpdateRequestSchema: Schema<DirectDebitBankAccountUpdateRequest> = typedExpandoObject(
  {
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
  },
  'additionalProperties',
  optional(unknown())
);
