/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Token Response Card Data Card schema. */
export interface TokenResponseCardDataCard {
  /** Cardholder name. */
  cardholder?: string;
  /** Card expiration month. */
  expMonth?: number;
  /** Card expiration year. */
  expYear?: number;
  /** Card bin value. */
  cardBin?: string;
  /** Last four value. */
  lastFour?: string;
  /** Brand or network name. */
  brand?: string;
  /** Card type value. */
  cardType?: string;
  /** Country code. */
  country?: string;
  /** Category value. */
  category?: string | null;
  /** Issuer value. */
  issuer?: string | null;
  /** Sub brand value. */
  subBrand?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseCardDataCardSchema: Schema<TokenResponseCardDataCard> = typedExpandoObject(
  {
    cardholder: ['cardholder', optional(string())],
    expMonth: ['exp_month', optional(number())],
    expYear: ['exp_year', optional(number())],
    cardBin: ['card_bin', optional(string())],
    lastFour: ['last_four', optional(string())],
    brand: ['brand', optional(string())],
    cardType: ['card_type', optional(string())],
    country: ['country', optional(string())],
    category: ['category', optional(nullable(string()))],
    issuer: ['issuer', optional(nullable(string()))],
    subBrand: ['sub_brand', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
