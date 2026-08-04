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

/** A dictionary containing necessary key-value pairs for sending the request. */
export interface IssuerTokenPayload {
  /** Generic payload key used by most payment providers. */
  requestData?: string;
  /** d-barai payment service code. */
  sSpcd?: string;
  /** d-barai coupon token. */
  sCptok?: string;
  /** d-barai terminal key. */
  sTerkn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const issuerTokenPayloadSchema: Schema<IssuerTokenPayload> = typedExpandoObject(
  {
    requestData: ['request_data', optional(string())],
    sSpcd: ['sSpcd', optional(string())],
    sCptok: ['sCptok', optional(string())],
    sTerkn: ['sTerkn', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
