/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TokenResponseCardDataBilling,
  tokenResponseCardDataBillingSchema,
} from './tokenResponseCardDataBilling.js';
import {
  TokenResponseCardDataCard,
  tokenResponseCardDataCardSchema,
} from './tokenResponseCardDataCard.js';
import {
  TokenResponseCardDataCvvAuthorize,
  tokenResponseCardDataCvvAuthorizeSchema,
} from './tokenResponseCardDataCvvAuthorize.js';
import {
  TokenResponseCardDataCvvAuthorizeCheck,
  tokenResponseCardDataCvvAuthorizeCheckSchema,
} from './tokenResponseCardDataCvvAuthorizeCheck.js';
import {
  TokenResponseCardDataThreeDs,
  tokenResponseCardDataThreeDsSchema,
} from './tokenResponseCardDataThreeDs.js';

/** Token Response Card Data schema. */
export interface TokenResponseCardData {
  /** Token Response Card Data Card schema. */
  card?: TokenResponseCardDataCard;
  /** Token Response Card Data Billing schema. */
  billing?: TokenResponseCardDataBilling;
  /** Token Response Card Data Cvv Authorize schema. */
  cvvAuthorize?: TokenResponseCardDataCvvAuthorize;
  /** Token Response Card Data Cvv Authorize Check schema. */
  cvvAuthorizeCheck?: TokenResponseCardDataCvvAuthorizeCheck;
  /** Token Response Card Data Three Ds schema. */
  threeDs?: TokenResponseCardDataThreeDs;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseCardDataSchema: Schema<TokenResponseCardData> = lazy(
  () =>
    typedExpandoObject(
      {
        card: ['card', optional(tokenResponseCardDataCardSchema)],
        billing: ['billing', optional(tokenResponseCardDataBillingSchema)],
        cvvAuthorize: [
          'cvv_authorize',
          optional(tokenResponseCardDataCvvAuthorizeSchema),
        ],
        cvvAuthorizeCheck: [
          'cvv_authorize_check',
          optional(tokenResponseCardDataCvvAuthorizeCheckSchema),
        ],
        threeDs: ['three_ds', optional(tokenResponseCardDataThreeDsSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
