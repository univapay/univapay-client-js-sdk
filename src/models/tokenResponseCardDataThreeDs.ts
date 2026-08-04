/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { PaymentError, paymentErrorSchema } from './paymentError.js';
import {
  TokenResponseCardDataThreeDsStatus,
  tokenResponseCardDataThreeDsStatusSchema,
} from './tokenResponseCardDataThreeDsStatus.js';

/** Token Response Card Data Three Ds schema. */
export interface TokenResponseCardDataThreeDs {
  /** Enabled value. */
  enabled?: boolean;
  /** Token Response Card Data Three Ds Status schema. */
  status?: TokenResponseCardDataThreeDsStatus;
  /** Redirect endpoint URL. */
  redirectEndpoint?: string | null;
  /** Redirect identifier. */
  redirectId?: string | null;
  /** Indicates if the 3DS check was exempted. When creating charge 3DS check will not be required. */
  exempted?: boolean;
  /** Payment error details, or null if successful. */
  error?: PaymentError | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseCardDataThreeDsSchema: Schema<TokenResponseCardDataThreeDs> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        status: ['status', optional(tokenResponseCardDataThreeDsStatusSchema)],
        redirectEndpoint: ['redirect_endpoint', optional(nullable(string()))],
        redirectId: ['redirect_id', optional(nullable(string()))],
        exempted: ['exempted', optional(boolean())],
        error: ['error', optional(nullable(paymentErrorSchema))],
      },
      'additionalProperties',
      optional(unknown())
    )
);
