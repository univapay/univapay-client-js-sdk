/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Result payload returned by the customs declaration formatter. */
export interface CustomsDeclarationWebhookResult {
  /** Customs authority that approved the declaration. */
  approvingAuthority?: string | null;
  /** Gateway trade identifier. */
  tradeId?: string | null;
  /** Gateway transaction identifier for customs. */
  transactionId?: string | null;
  /** Gateway charge transaction identifier linked to the declaration. */
  chargeTransactionId?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookResultSchema: Schema<CustomsDeclarationWebhookResult> = typedExpandoObject(
  {
    approvingAuthority: ['approving_authority', optional(nullable(string()))],
    tradeId: ['trade_id', optional(nullable(string()))],
    transactionId: ['transaction_id', optional(nullable(string()))],
    chargeTransactionId: [
      'charge_transaction_id',
      optional(nullable(string())),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
