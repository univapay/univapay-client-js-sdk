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

/** Request payload for scheduling a transfer against an active bank account. */
export interface DirectDebitBankTransferCreateRequest {
  /** Transfer amount in JPY. Must be a positive, non-zero whole number. */
  amount: bigint;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankTransferCreateRequestSchema: Schema<DirectDebitBankTransferCreateRequest> = typedExpandoObject(
  { amount: ['amount', bigint()] },
  'additionalProperties',
  optional(unknown())
);
