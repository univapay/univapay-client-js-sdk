/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  bigint,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Request payload for changing a transfer's amount. Only permitted while the transfer is unlocked. */
export interface DirectDebitBankTransferPatchRequest {
  /** Transfer amount in JPY. Must be a positive, non-zero whole number. */
  amount: bigint;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankTransferPatchRequestSchema: Schema<DirectDebitBankTransferPatchRequest> = typedExpandoObject(
  { amount: ['amount', bigint()] },
  'additionalProperties',
  optional(unknown())
);
