/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Response Bank Transfer Data schema. */
export interface TokenResponseBankTransferData {
  /** The bank brand identifier (e.g., 'aozora_bank'). */
  brand?: string;
  /** ISO 8601 duration format (e.g., 'PT168H'). */
  expirationPeriod?: string;
  /** Time shift applied to the expiration, typically pushing it to the end of the day  in a specific timezone (e.g., '23:59:59+09:00'). */
  expirationTimeShift?: string;
  /** Bank code value. */
  bankCode?: string | null;
  /** Bank name value. */
  bankName?: string | null;
  /** Bank branch code. */
  branchCode?: string | null;
  /** Bank branch name. */
  branchName?: string | null;
  /** Bank account number. */
  accountNumber?: string | null;
  /** Bank account holder name. */
  accountHolderName?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseBankTransferDataSchema: Schema<TokenResponseBankTransferData> = typedExpandoObject(
  {
    brand: ['brand', optional(string())],
    expirationPeriod: ['expiration_period', optional(string())],
    expirationTimeShift: ['expiration_time_shift', optional(string())],
    bankCode: ['bank_code', optional(nullable(string()))],
    bankName: ['bank_name', optional(nullable(string()))],
    branchCode: ['branch_code', optional(nullable(string()))],
    branchName: ['branch_name', optional(nullable(string()))],
    accountNumber: ['account_number', optional(nullable(string()))],
    accountHolderName: ['account_holder_name', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
