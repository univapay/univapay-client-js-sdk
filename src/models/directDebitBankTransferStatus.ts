/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitBankTransferStatus
 */
export enum DirectDebitBankTransferStatus {
  Awaiting = 'awaiting',
  Successful = 'successful',
  Failed = 'failed',
}

/**
 * Schema for DirectDebitBankTransferStatus
 */
export const directDebitBankTransferStatusSchema: Schema<DirectDebitBankTransferStatus> = stringEnum(
  DirectDebitBankTransferStatus
);
