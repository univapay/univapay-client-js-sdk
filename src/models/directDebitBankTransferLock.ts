/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitBankTransferLock
 */
export enum DirectDebitBankTransferLock {
  Unlocked = 'unlocked',
  Locked = 'locked',
}

/**
 * Schema for DirectDebitBankTransferLock
 */
export const directDebitBankTransferLockSchema: Schema<DirectDebitBankTransferLock> = stringEnum(
  DirectDebitBankTransferLock
);
