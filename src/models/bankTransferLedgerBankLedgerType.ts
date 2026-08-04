/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BankTransferLedgerBankLedgerType
 */
export enum BankTransferLedgerBankLedgerType {
  Deposit = 'deposit',
  Payment = 'payment',
}

/**
 * Schema for BankTransferLedgerBankLedgerType
 */
export const bankTransferLedgerBankLedgerTypeSchema: Schema<BankTransferLedgerBankLedgerType> = stringEnum(
  BankTransferLedgerBankLedgerType
);
