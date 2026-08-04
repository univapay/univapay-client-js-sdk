/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BaseOnlineDataOsType
 */
export enum BaseOnlineDataOsType {
  Android = 'android',
  Ios = 'ios',
}

/**
 * Schema for BaseOnlineDataOsType
 */
export const baseOnlineDataOsTypeSchema: Schema<BaseOnlineDataOsType> = stringEnum(
  BaseOnlineDataOsType
);
