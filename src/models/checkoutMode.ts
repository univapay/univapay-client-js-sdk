/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CheckoutMode
 */
export enum CheckoutMode {
  Live = 'live',
  Test = 'test',
  LiveTest = 'live_test',
}

/**
 * Schema for CheckoutMode
 */
export const checkoutModeSchema: Schema<CheckoutMode> = stringEnum(
  CheckoutMode
);
