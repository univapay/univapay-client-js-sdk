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

/** Response payload returned after deriving a deterministic customer ID. */
export interface CreateCustomerIdResponse {
  /** Deterministic UUID derived from the store and the supplied local `customer_id`. Identical for repeated calls with the same inputs. */
  customerId?: string;
  additionalProperties?: Record<string, unknown>;
}

export const createCustomerIdResponseSchema: Schema<CreateCustomerIdResponse> = typedExpandoObject(
  { customerId: ['customer_id', optional(string())] },
  'additionalProperties',
  optional(unknown())
);
