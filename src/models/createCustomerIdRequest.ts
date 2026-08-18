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

/** Request payload for deriving a deterministic customer ID. */
export interface CreateCustomerIdRequest {
  /** The merchant's own local identifier for the customer, used as the seed for a deterministic per-store UUID. */
  customerId: string;
  additionalProperties?: Record<string, unknown>;
}

export const createCustomerIdRequestSchema: Schema<CreateCustomerIdRequest> = typedExpandoObject(
  { customerId: ['customer_id', string()] },
  'additionalProperties',
  optional(unknown())
);
