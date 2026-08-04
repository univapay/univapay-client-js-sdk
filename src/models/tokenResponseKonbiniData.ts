/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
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
  TokenResponsePhoneNumber,
  tokenResponsePhoneNumberSchema,
} from './tokenResponsePhoneNumber.js';

/** Token Response Konbini Data schema. */
export interface TokenResponseKonbiniData {
  /** Customer name. */
  customerName?: string;
  /** Base Konbini Data Convenience Store schema. */
  convenienceStore?: BaseKonbiniDataConvenienceStore;
  /** ISO-8601 Duration (e.g., 'P7D'). Default is 30 days. */
  expirationPeriod?: string;
  /** Time shift applied to the expiration, typically pushing it to the end of the day in a specific timezone (e.g., '23:59:59.999999+09:00'). */
  expirationTimeShift?: string | null;
  /** Token Response Phone Number schema. */
  phoneNumber?: TokenResponsePhoneNumber;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseKonbiniDataSchema: Schema<TokenResponseKonbiniData> = lazy(
  () =>
    typedExpandoObject(
      {
        customerName: ['customer_name', optional(string())],
        convenienceStore: [
          'convenience_store',
          optional(baseKonbiniDataConvenienceStoreSchema),
        ],
        expirationPeriod: ['expiration_period', optional(string())],
        expirationTimeShift: [
          'expiration_time_shift',
          optional(nullable(string())),
        ],
        phoneNumber: ['phone_number', optional(tokenResponsePhoneNumberSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
