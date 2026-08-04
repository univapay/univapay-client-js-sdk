/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for IssuerTokenPaymentType
 */
export enum IssuerTokenPaymentType {
  Online = 'online',
  BankTransfer = 'bank_transfer',
}

/**
 * Schema for IssuerTokenPaymentType
 */
export const issuerTokenPaymentTypeSchema: Schema<IssuerTokenPaymentType> = stringEnum(
  IssuerTokenPaymentType
);
