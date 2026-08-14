/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitBankAccountType
 */
export enum DirectDebitBankAccountType {
  Regular = 'regular',
  Current = 'current',
  Savings = 'savings',
  Others = 'others',
}

/**
 * Schema for DirectDebitBankAccountType
 */
export const directDebitBankAccountTypeSchema: Schema<DirectDebitBankAccountType> = stringEnum(
  DirectDebitBankAccountType
);
