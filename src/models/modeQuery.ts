/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ModeQuery
 */
export enum ModeQuery {
  Live = 'live',
  Test = 'test',
}

/**
 * Schema for ModeQuery
 */
export const modeQuerySchema: Schema<ModeQuery> = stringEnum(ModeQuery);
