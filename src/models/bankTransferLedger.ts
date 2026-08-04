/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BankTransferLedgerBankLedgerType,
  bankTransferLedgerBankLedgerTypeSchema,
} from './bankTransferLedgerBankLedgerType.js';
import {
  BankTransferLedgerMode,
  bankTransferLedgerModeSchema,
} from './bankTransferLedgerMode.js';

/** Single bank transfer ledger entry associated with a charge. */
export interface BankTransferLedger {
  /** Bank Transfer Ledger Bank Ledger Type schema. */
  bankLedgerType?: BankTransferLedgerBankLedgerType;
  /** Amount in the smallest currency unit. */
  amount?: number;
  /** Current balance in the smallest currency unit. */
  balance?: number;
  /** Virtual bank account holder name. */
  virtualBankAccountHolderName?: string;
  /** Virtual bank account number. */
  virtualBankAccountNumber?: string;
  /** Virtual account id value. */
  virtualAccountId?: string;
  /** Transaction date. */
  transactionDate?: string;
  /** Transaction timestamp. */
  transactionTimestamp?: string;
  /** Bank Transfer Ledger Mode schema. */
  mode?: BankTransferLedgerMode;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const bankTransferLedgerSchema: Schema<BankTransferLedger> = typedExpandoObject(
  {
    bankLedgerType: [
      'bank_ledger_type',
      optional(bankTransferLedgerBankLedgerTypeSchema),
    ],
    amount: ['amount', optional(number())],
    balance: ['balance', optional(number())],
    virtualBankAccountHolderName: [
      'virtual_bank_account_holder_name',
      optional(string()),
    ],
    virtualBankAccountNumber: [
      'virtual_bank_account_number',
      optional(string()),
    ],
    virtualAccountId: ['virtual_account_id', optional(string())],
    transactionDate: ['transaction_date', optional(string())],
    transactionTimestamp: ['transaction_timestamp', optional(string())],
    mode: ['mode', optional(bankTransferLedgerModeSchema)],
    createdOn: ['created_on', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
