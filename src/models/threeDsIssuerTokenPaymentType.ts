/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ThreeDsIssuerTokenPaymentType
 */
export enum ThreeDsIssuerTokenPaymentType {
  Card = 'card',
}

/**
 * Schema for ThreeDsIssuerTokenPaymentType
 */
export const threeDsIssuerTokenPaymentTypeSchema: Schema<ThreeDsIssuerTokenPaymentType> = stringEnum(
  ThreeDsIssuerTokenPaymentType
);
