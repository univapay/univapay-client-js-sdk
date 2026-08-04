/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ApiErrorStatus
 */
export enum ApiErrorStatus {
  Error = 'error',
}

/**
 * Schema for ApiErrorStatus
 */
export const apiErrorStatusSchema: Schema<ApiErrorStatus> = stringEnum(
  ApiErrorStatus
);
