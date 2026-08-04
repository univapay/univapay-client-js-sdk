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

/** Structured detail entry describing a single API validation or business error. */
export interface ApiErrorDetail {
  /** The field name of the parameter that caused the error (lower_snake_case). */
  field?: string;
  /** Detailed reason for the nested error (UPPER_SNAKE_CASE or English description). */
  reason?: string;
  additionalProperties?: Record<string, unknown>;
}

export const apiErrorDetailSchema: Schema<ApiErrorDetail> = typedExpandoObject(
  {
    field: ['field', optional(string())],
    reason: ['reason', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
