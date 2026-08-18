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

/** Request payload for enabling 3DS on a recurring token. Both the body and `redirect_endpoint` are optional. */
export interface EnableTokenThreeDsRequest {
  /** URL to redirect the customer to after 3DS authentication. */
  redirectEndpoint?: string;
  additionalProperties?: Record<string, unknown>;
}

export const enableTokenThreeDsRequestSchema: Schema<EnableTokenThreeDsRequest> = typedExpandoObject(
  { redirectEndpoint: ['redirect_endpoint', optional(string())] },
  'additionalProperties',
  optional(unknown())
);
