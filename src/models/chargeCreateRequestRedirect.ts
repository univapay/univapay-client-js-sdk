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

/** Charge Create Request Redirect schema. */
export interface ChargeCreateRequestRedirect {
  /** URL to redirect the customer to after payment completion. */
  endpoint?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCreateRequestRedirectSchema: Schema<ChargeCreateRequestRedirect> = typedExpandoObject(
  { endpoint: ['endpoint', optional(string())] },
  'additionalProperties',
  optional(unknown())
);
