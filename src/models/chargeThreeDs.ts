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

/** Charge Three Ds schema. */
export interface ChargeThreeDs {
  /** Redirect endpoint URL. */
  redirectEndpoint?: string;
  /** Processing mode for the resource. */
  mode?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeThreeDsSchema: Schema<ChargeThreeDs> = typedExpandoObject(
  {
    redirectEndpoint: ['redirect_endpoint', optional(string())],
    mode: ['mode', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
