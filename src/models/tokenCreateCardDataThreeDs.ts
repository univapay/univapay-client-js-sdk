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

/** Token Create Card Data Three Ds schema. */
export interface TokenCreateCardDataThreeDs {
  /** Enabled value. */
  enabled?: boolean;
  /** Redirect endpoint URL. */
  redirectEndpoint?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreateCardDataThreeDsSchema: Schema<TokenCreateCardDataThreeDs> = typedExpandoObject(
  {
    enabled: ['enabled', optional(boolean())],
    redirectEndpoint: ['redirect_endpoint', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
