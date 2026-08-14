/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitBankTransferError
 */
export enum DirectDebitBankTransferError {
  InsufficientFunds = 'insufficient_funds',
  NoDepositTransaction = 'no_deposit_transaction',
  TransferStoppedByDepositor = 'transfer_stopped_by_depositor',
  NoAccountTransferRequest = 'no_account_transfer_request',
  TransferStoppedByTrustee = 'transfer_stopped_by_trustee',
  OtherError = 'other_error',
  UnknownError = 'unknown_error',
}

/**
 * Schema for DirectDebitBankTransferError
 */
export const directDebitBankTransferErrorSchema: Schema<DirectDebitBankTransferError> = stringEnum(
  DirectDebitBankTransferError
);
