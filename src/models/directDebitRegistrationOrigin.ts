/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitRegistrationOrigin
 */
export enum DirectDebitRegistrationOrigin {
  Anywhere = 'anywhere',
  MerchantConsole = 'merchant_console',
}

/**
 * Schema for DirectDebitRegistrationOrigin
 */
export const directDebitRegistrationOriginSchema: Schema<DirectDebitRegistrationOrigin> = stringEnum(
  DirectDebitRegistrationOrigin
);
