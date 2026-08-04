/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Create Card Data Cvv Authorize schema. */
export interface TokenCreateCardDataCvvAuthorize {
  /** Enabled value. */
  enabled?: boolean;
  /** ISO-4217 currency code. */
  currency?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreateCardDataCvvAuthorizeSchema: Schema<TokenCreateCardDataCvvAuthorize> = typedExpandoObject(
  {
    enabled: ['enabled', optional(boolean())],
    currency: ['currency', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
