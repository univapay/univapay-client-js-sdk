/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Charge Redirect schema. */
export interface ChargeRedirect {
  /** Endpoint value. */
  endpoint?: string;
  /** Redirect identifier. */
  redirectId?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeRedirectSchema: Schema<ChargeRedirect> = typedExpandoObject(
  {
    endpoint: ['endpoint', optional(string())],
    redirectId: ['redirect_id', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
