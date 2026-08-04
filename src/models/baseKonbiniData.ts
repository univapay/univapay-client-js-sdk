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
import {
  BaseKonbiniDataConvenienceStore,
  baseKonbiniDataConvenienceStoreSchema,
} from './baseKonbiniDataConvenienceStore.js';

/** Base Konbini Data schema. */
export interface BaseKonbiniData {
  /** Customer name. */
  customerName?: string;
  /** Base Konbini Data Convenience Store schema. */
  convenienceStore?: BaseKonbiniDataConvenienceStore;
  /** ISO-8601 Duration (e.g., 'P7D'). Default is 30 days. */
  expirationPeriod?: string;
  additionalProperties?: Record<string, unknown>;
}

export const baseKonbiniDataSchema: Schema<BaseKonbiniData> = typedExpandoObject(
  {
    customerName: ['customer_name', optional(string())],
    convenienceStore: [
      'convenience_store',
      optional(baseKonbiniDataConvenienceStoreSchema),
    ],
    expirationPeriod: ['expiration_period', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
