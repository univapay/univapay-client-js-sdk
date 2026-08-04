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

/** Request body for updating the payment method (transaction token) of a subscription. The new token must belong to the same store, be active, and match the subscription's mode. */
export interface SubscriptionPatchTokenRequest {
  /** The ID of the new transaction token to use for future subscription payments. Must be a recurring or subscription-type token for the same store. */
  transactionTokenId: string;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionPatchTokenRequestSchema: Schema<SubscriptionPatchTokenRequest> = typedExpandoObject(
  { transactionTokenId: ['transaction_token_id', string()] },
  'additionalProperties',
  optional(unknown())
);
