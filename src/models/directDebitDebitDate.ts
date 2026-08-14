/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for DirectDebitDebitDate
 */
export enum DirectDebitDebitDate {
  Fourteen = 'fourteen',
  TwentySeven = 'twenty_seven',
}

/**
 * Schema for DirectDebitDebitDate
 */
export const directDebitDebitDateSchema: Schema<DirectDebitDebitDate> = stringEnum(
  DirectDebitDebitDate
);
