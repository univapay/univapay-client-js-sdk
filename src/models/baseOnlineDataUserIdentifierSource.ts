/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BaseOnlineDataUserIdentifierSource
 */
export enum BaseOnlineDataUserIdentifierSource {
  Provided = 'provided',
  Internal = 'internal',
}

/**
 * Schema for BaseOnlineDataUserIdentifierSource
 */
export const baseOnlineDataUserIdentifierSourceSchema: Schema<BaseOnlineDataUserIdentifierSource> = stringEnum(
  BaseOnlineDataUserIdentifierSource
);
