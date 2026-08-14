/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  bigint,
  nullable,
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
import {
  DirectDebitBankTransferError,
  directDebitBankTransferErrorSchema,
} from './directDebitBankTransferError.js';
import {
  DirectDebitBankTransferLock,
  directDebitBankTransferLockSchema,
} from './directDebitBankTransferLock.js';
import {
  DirectDebitBankTransferStatus,
  directDebitBankTransferStatusSchema,
} from './directDebitBankTransferStatus.js';
import {
  DirectDebitDebitDate,
  directDebitDebitDateSchema,
} from './directDebitDebitDate.js';

/** A single scheduled pull of funds from a registered bank account. The bank account details are copied onto the transfer at registration time, so later edits to the account do not change past transfers. */
export interface DirectDebitBankTransfer {
  /** Unique identifier of a direct debit bank transfer (振替ID). */
  id?: string;
  /** Identifier of the merchant in the legacy direct debit system. */
  legacyStoreId?: string;
  /** The merchant that owns this transfer. */
  merchantId?: string;
  /** Unique identifier of a direct debit bank account (銀行口座ID). */
  bankAccountId?: string;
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
  /** Transfer amount in JPY. Must be a positive, non-zero whole number. */
  amount?: bigint;
  /** Monthly debit cycle — funds are pulled on either the 14th or the 27th. */
  debitDate?: DirectDebitDebitDate;
  /** The actual business day on which funds are pulled (計算された振替日), derived from the debit cycle. */
  calculatedDebitDate?: string;
  /** Whether the transfer can still be edited. Transfers are `unlocked` until the upload deadline for their debit cycle passes, after which they are `locked` and can no longer be changed or deleted. */
  lock?: DirectDebitBankTransferLock;
  /** Transfer state. `awaiting` until the bank reports back, then `successful` or `failed`. Results are reflected days after the debit date, not immediately. */
  status?: DirectDebitBankTransferStatus;
  /** Failure reason, or null while the transfer is awaiting a result or has succeeded. */
  error?: DirectDebitBankTransferError | null;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Timestamp when the resource was last updated. */
  updatedOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankTransferSchema: Schema<DirectDebitBankTransfer> = typedExpandoObject(
  {
    id: ['id', optional(string())],
    legacyStoreId: ['legacy_store_id', optional(string())],
    merchantId: ['merchant_id', optional(string())],
    bankAccountId: ['bank_account_id', optional(string())],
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
    amount: ['amount', optional(bigint())],
    debitDate: ['debit_date', optional(directDebitDebitDateSchema)],
    calculatedDebitDate: ['calculated_debit_date', optional(string())],
    lock: ['lock', optional(directDebitBankTransferLockSchema)],
    status: ['status', optional(directDebitBankTransferStatusSchema)],
    error: ['error', optional(nullable(directDebitBankTransferErrorSchema))],
    createdOn: ['created_on', optional(string())],
    updatedOn: ['updated_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
