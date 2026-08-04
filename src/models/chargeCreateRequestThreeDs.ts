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
import {
  ChargeCreateRequestThreeDsMode,
  chargeCreateRequestThreeDsModeSchema,
} from './chargeCreateRequestThreeDsMode.js';

/** Charge Create Request Three Ds schema. */
export interface ChargeCreateRequestThreeDs {
  /** URL to redirect the customer to after 3DS authentication. */
  redirectEndpoint?: string;
  /** 3D-Secure authentication type. App Token Secret is required to use 'skip'. */
  mode?: ChargeCreateRequestThreeDsMode;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCreateRequestThreeDsSchema: Schema<ChargeCreateRequestThreeDs> = typedExpandoObject(
  {
    redirectEndpoint: ['redirect_endpoint', optional(string())],
    mode: ['mode', optional(chargeCreateRequestThreeDsModeSchema)],
  },
  'additionalProperties',
  optional(unknown())
);
