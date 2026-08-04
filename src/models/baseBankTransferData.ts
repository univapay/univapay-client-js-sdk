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

/** Base Bank Transfer Data schema. */
export interface BaseBankTransferData {
  /** The bank brand identifier (e.g., 'aozora_bank'). */
  brand?: string;
  /** ISO 8601 duration format (e.g., 'PT168H'). */
  expirationPeriod?: string;
  /** Time shift applied to the expiration, typically pushing it to the end of the day  in a specific timezone (e.g., '23:59:59+09:00'). */
  expirationTimeShift?: string;
  additionalProperties?: Record<string, unknown>;
}

export const baseBankTransferDataSchema: Schema<BaseBankTransferData> = typedExpandoObject(
  {
    brand: ['brand', optional(string())],
    expirationPeriod: ['expiration_period', optional(string())],
    expirationTimeShift: ['expiration_time_shift', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
