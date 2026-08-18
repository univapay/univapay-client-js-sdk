/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TransactionHistoryServiceProvider
 */
export enum TransactionHistoryServiceProvider {
  Credit = 'credit',
  Convenience = 'convenience',
  BankTransfer = 'bank_transfer',
  Paidy = 'paidy',
  PayPay = 'pay_pay',
  Alipay = 'alipay',
  WeChat = 'we_chat',
  Docomo = 'docomo',
  Mercari = 'mercari',
  Au = 'au',
  Rakuten = 'rakuten',
  Bartong = 'bartong',
  Jkopay = 'jkopay',
  GinkoPay = 'ginko_pay',
  AeonPay = 'aeon_pay',
  Eromnet = 'eromnet',
  Test = 'test',
}

/**
 * Schema for TransactionHistoryServiceProvider
 */
export const transactionHistoryServiceProviderSchema: Schema<TransactionHistoryServiceProvider> = stringEnum(
  TransactionHistoryServiceProvider
);
