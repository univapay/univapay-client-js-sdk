/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ChargeMode
 */
export enum ChargeMode {
  Live = 'live',
  Test = 'test',
}

/**
 * Schema for ChargeMode
 */
export const chargeModeSchema: Schema<ChargeMode> = stringEnum(ChargeMode);
