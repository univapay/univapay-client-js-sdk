/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionTokenCreateRequestPaymentType
 */
export enum TransactionTokenCreateRequestPaymentType {
  Card = 'card',
  Online = 'online',
  Konbini = 'konbini',
  BankTransfer = 'bank_transfer',
  QrScan = 'qr_scan',
  QrMerchant = 'qr_merchant',
  Paidy = 'paidy',
}

/**
 * Schema for TransactionTokenCreateRequestPaymentType
 */
export const transactionTokenCreateRequestPaymentTypeSchema: Schema<TransactionTokenCreateRequestPaymentType> = stringEnum(
  TransactionTokenCreateRequestPaymentType
);
