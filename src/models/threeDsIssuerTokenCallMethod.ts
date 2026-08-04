/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ThreeDsIssuerTokenCallMethod
 */
export enum ThreeDsIssuerTokenCallMethod {
  HttpPost = 'http_post',
}

/**
 * Schema for ThreeDsIssuerTokenCallMethod
 */
export const threeDsIssuerTokenCallMethodSchema: Schema<ThreeDsIssuerTokenCallMethod> = stringEnum(
  ThreeDsIssuerTokenCallMethod
);
