/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BaseKonbiniDataConvenienceStore,
  baseKonbiniDataConvenienceStoreSchema,
} from './baseKonbiniDataConvenienceStore.js';
import {
  TokenCreatePhoneNumber,
  tokenCreatePhoneNumberSchema,
} from './tokenCreatePhoneNumber.js';

/** Token Create Konbini Data schema. */
export interface TokenCreateKonbiniData {
  /** Customer name. */
  customerName: string;
  /** Base Konbini Data Convenience Store schema. */
  convenienceStore: BaseKonbiniDataConvenienceStore;
  /** ISO-8601 Duration (e.g., 'P7D'). Default is 30 days. */
  expirationPeriod?: string;
  /** Token Create Phone Number schema. */
  phoneNumber: TokenCreatePhoneNumber;
  /** Expiration time shift value. */
  expirationTimeShift?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreateKonbiniDataSchema: Schema<TokenCreateKonbiniData> = lazy(
  () =>
    typedExpandoObject(
      {
        customerName: ['customer_name', string()],
        convenienceStore: [
          'convenience_store',
          baseKonbiniDataConvenienceStoreSchema,
        ],
        expirationPeriod: ['expiration_period', optional(string())],
        phoneNumber: ['phone_number', tokenCreatePhoneNumberSchema],
        expirationTimeShift: ['expiration_time_shift', optional(string())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
