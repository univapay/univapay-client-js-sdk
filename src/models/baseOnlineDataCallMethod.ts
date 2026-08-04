/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BaseOnlineDataCallMethod
 */
export enum BaseOnlineDataCallMethod {
  HttpGet = 'http_get',
  HttpPost = 'http_post',
  HttpGetMobile = 'http_get_mobile',
  Sdk = 'sdk',
  Web = 'web',
  App = 'app',
}

/**
 * Schema for BaseOnlineDataCallMethod
 */
export const baseOnlineDataCallMethodSchema: Schema<BaseOnlineDataCallMethod> = stringEnum(
  BaseOnlineDataCallMethod
);
