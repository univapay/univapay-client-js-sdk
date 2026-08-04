/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Request payload for capturing an authorized charge. */
export interface ChargeCaptureRequest {
  /** The amount to capture. Must be less than or equal to the authorized amount. */
  amount: number;
  /** ISO-4217 currency code. Must exactly match the currency used during authorization. */
  currency: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCaptureRequestSchema: Schema<ChargeCaptureRequest> = typedExpandoObject(
  { amount: ['amount', number()], currency: ['currency', string()] },
  'additionalProperties',
  optional(unknown())
);
