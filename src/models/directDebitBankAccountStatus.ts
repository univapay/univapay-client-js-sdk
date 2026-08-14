/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitBankAccountStatus
 */
export enum DirectDebitBankAccountStatus {
  Active = 'active',
  Inactive = 'inactive',
  RegistrationFailed = 'registration_failed',
}

/**
 * Schema for DirectDebitBankAccountStatus
 */
export const directDebitBankAccountStatusSchema: Schema<DirectDebitBankAccountStatus> = stringEnum(
  DirectDebitBankAccountStatus
);
