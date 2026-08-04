/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  IssuerTokenPayload,
  issuerTokenPayloadSchema,
} from './issuerTokenPayload.js';

/** 3-D Secure issuer token payload. */
export interface ThreeDsIssuerToken {
  /** Only 'card' is supported for 3-D Secure issuer tokens. */
  paymentType: string;
  /** The 3-D Secure authentication URL to which the client must send the request. */
  issuerToken: string;
  /** Execution method. Currently, only 'http_post' is supported. */
  callMethod: string;
  /** Key-value pairs required to complete the payment action, or null if not applicable. Used when `call_method` is `http_post`. When present, this JSON must be converted by the client to match the expected `content_type` (e.g., transformed into an `application/x-www-form-urlencoded` string) before sending the POST request. */
  payload?: IssuerTokenPayload | null;
  /** The expected content type of the payload required by the card issuer's endpoint  (e.g., 'application/x-www-form-urlencoded; charset=UTF-8'). */
  contentType: string;
  additionalProperties?: Record<string, unknown>;
}

export const threeDsIssuerTokenSchema: Schema<ThreeDsIssuerToken> = lazy(() =>
  typedExpandoObject(
    {
      paymentType: ['payment_type', string()],
      issuerToken: ['issuer_token', string()],
      callMethod: ['call_method', string()],
      payload: ['payload', optional(nullable(issuerTokenPayloadSchema))],
      contentType: ['content_type', string()],
    },
    'additionalProperties',
    optional(unknown())
  )
);
