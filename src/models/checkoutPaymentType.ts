/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CheckoutPaymentType
 */
export enum CheckoutPaymentType {
  Card = 'card',
  QrScan = 'qr_scan',
  QrMerchant = 'qr_merchant',
  Konbini = 'konbini',
  ApplePay = 'apple_pay',
  Paidy = 'paidy',
  Online = 'online',
  BankTransfer = 'bank_transfer',
}

/**
 * Schema for CheckoutPaymentType
 */
export const checkoutPaymentTypeSchema: Schema<CheckoutPaymentType> = stringEnum(
  CheckoutPaymentType
);
