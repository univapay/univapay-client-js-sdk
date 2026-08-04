/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for IssuerTokenCallMethod
 */
export enum IssuerTokenCallMethod {
  HttpGet = 'http_get',
  HttpPost = 'http_post',
  Sdk = 'sdk',
  Web = 'web',
  App = 'app',
}

/**
 * Schema for IssuerTokenCallMethod
 */
export const issuerTokenCallMethodSchema: Schema<IssuerTokenCallMethod> = stringEnum(
  IssuerTokenCallMethod
);
