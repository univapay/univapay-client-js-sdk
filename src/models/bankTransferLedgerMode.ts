/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BankTransferLedgerMode
 */
export enum BankTransferLedgerMode {
  Live = 'live',
  Test = 'test',
}

/**
 * Schema for BankTransferLedgerMode
 */
export const bankTransferLedgerModeSchema: Schema<BankTransferLedgerMode> = stringEnum(
  BankTransferLedgerMode
);
