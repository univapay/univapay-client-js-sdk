/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenPaymentType
 */
export enum TransactionTokenPaymentType {
  Card = 'card',
  Paidy = 'paidy',
  Online = 'online',
  Konbini = 'konbini',
  BankTransfer = 'bank_transfer',
  QrScan = 'qr_scan',
  QrMerchant = 'qr_merchant',
}

/**
 * Schema for TransactionTokenPaymentType
 */
export const transactionTokenPaymentTypeSchema: Schema<TransactionTokenPaymentType> = stringEnum(
  TransactionTokenPaymentType
);
