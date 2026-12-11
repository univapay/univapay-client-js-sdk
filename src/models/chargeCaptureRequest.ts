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

/** Request payload for capturing an authorized charge. Both fields are optional; omit the entire body to capture the full outstanding amount. */
export interface ChargeCaptureRequest {
  /** The amount to capture. Must be less than or equal to the authorized amount. If omitted, the full outstanding authorized amount is captured. An amount lower than the authorized amount is a partial capture and is rejected with `PARTIAL_CAPTURE_NOT_ALLOWED` where partial capture is not enabled. */
  amount?: number;
  /** ISO-4217 currency code. Must exactly match the currency used during authorization. If omitted, defaults to the currency originally requested on the charge. */
  currency?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCaptureRequestSchema: Schema<ChargeCaptureRequest> = typedExpandoObject(
  {
    amount: ['amount', optional(number())],
    currency: ['currency', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
