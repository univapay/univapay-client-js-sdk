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
  TokenCreateCardDataCvvAuthorize,
  tokenCreateCardDataCvvAuthorizeSchema,
} from './tokenCreateCardDataCvvAuthorize.js';
import {
  TokenCreateCardDataThreeDs,
  tokenCreateCardDataThreeDsSchema,
} from './tokenCreateCardDataThreeDs.js';
import {
  TokenCreatePhoneNumber,
  tokenCreatePhoneNumberSchema,
} from './tokenCreatePhoneNumber.js';

/** Token Create Card Data schema. */
export interface TokenCreateCardData {
  /** Cardholder name. */
  cardholder: string;
  /** Card number. */
  cardNumber: string;
  /** Card expiration month. */
  expMonth: string;
  /** Card expiration year. */
  expYear: string;
  /** Card security code. Required unless the store's `allow_empty_cvv` setting is enabled. */
  cvv: string | null;
  /** Primary street address line. */
  line1?: string;
  /** Secondary street address line. */
  line2?: string;
  /** State or prefecture. */
  state?: string;
  /** City or locality. */
  city?: string;
  /** Country code. */
  country?: string;
  /** Postal code. */
  zip?: string;
  /** Token Create Phone Number schema. */
  phoneNumber?: TokenCreatePhoneNumber;
  /** Token Create Card Data Cvv Authorize schema. */
  cvvAuthorize?: TokenCreateCardDataCvvAuthorize;
  /** Token Create Card Data Three Ds schema. */
  threeDs?: TokenCreateCardDataThreeDs;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreateCardDataSchema: Schema<TokenCreateCardData> = lazy(() =>
  typedExpandoObject(
    {
      cardholder: ['cardholder', string()],
      cardNumber: ['card_number', string()],
      expMonth: ['exp_month', string()],
      expYear: ['exp_year', string()],
      cvv: ['cvv', nullable(string())],
      line1: ['line1', optional(string())],
      line2: ['line2', optional(string())],
      state: ['state', optional(string())],
      city: ['city', optional(string())],
      country: ['country', optional(string())],
      zip: ['zip', optional(string())],
      phoneNumber: ['phone_number', optional(tokenCreatePhoneNumberSchema)],
      cvvAuthorize: [
        'cvv_authorize',
        optional(tokenCreateCardDataCvvAuthorizeSchema),
      ],
      threeDs: ['three_ds', optional(tokenCreateCardDataThreeDsSchema)],
    },
    'additionalProperties',
    optional(unknown())
  )
);
