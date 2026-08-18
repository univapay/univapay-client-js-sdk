/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CheckoutBankTransferMatchAmount
 */
export enum CheckoutBankTransferMatchAmount {
  Exact = 'exact',
  Maximum = 'maximum',
  Minimum = 'minimum',
  Disabled = 'disabled',
}

/**
 * Schema for CheckoutBankTransferMatchAmount
 */
export const checkoutBankTransferMatchAmountSchema: Schema<CheckoutBankTransferMatchAmount> = stringEnum(
  CheckoutBankTransferMatchAmount
);
