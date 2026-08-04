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
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Per-card-brand percent fee overrides. */
export interface MerchantWebhookCardBrandPercentFees {
  /** Percent fee override applied to Visa transactions. */
  visa?: number | null;
  /** Percent fee override applied to American Express transactions. */
  americanExpress?: number | null;
  /** Percent fee override applied to Mastercard transactions. */
  mastercard?: number | null;
  /** Percent fee override applied to Maestro transactions. */
  maestro?: number | null;
  /** Percent fee override applied to Discover transactions. */
  discover?: number | null;
  /** Percent fee override applied to JCB transactions. */
  jcb?: number | null;
  /** Percent fee override applied to Diners Club transactions. */
  dinersClub?: number | null;
  /** Percent fee override applied to UnionPay transactions. */
  unionPay?: number | null;
  /** Percent fee override applied to private-label card transactions. */
  privateLabel?: number | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookCardBrandPercentFeesSchema: Schema<MerchantWebhookCardBrandPercentFees> = typedExpandoObject(
  {
    visa: ['visa', optional(nullable(number()))],
    americanExpress: ['american_express', optional(nullable(number()))],
    mastercard: ['mastercard', optional(nullable(number()))],
    maestro: ['maestro', optional(nullable(number()))],
    discover: ['discover', optional(nullable(number()))],
    jcb: ['jcb', optional(nullable(number()))],
    dinersClub: ['diners_club', optional(nullable(number()))],
    unionPay: ['union_pay', optional(nullable(number()))],
    privateLabel: ['private_label', optional(nullable(number()))],
  },
  'additionalProperties',
  optional(unknown())
);
