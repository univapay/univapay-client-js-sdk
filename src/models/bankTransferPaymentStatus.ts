/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BankTransferPaymentStatus
 */
export enum BankTransferPaymentStatus {
  Unpaid = 'unpaid',
  Insufficient = 'insufficient',
  Exact = 'exact',
  Exceeded = 'exceeded',
}

/**
 * Schema for BankTransferPaymentStatus
 */
export const bankTransferPaymentStatusSchema: Schema<BankTransferPaymentStatus> = stringEnum(
  BankTransferPaymentStatus
);
