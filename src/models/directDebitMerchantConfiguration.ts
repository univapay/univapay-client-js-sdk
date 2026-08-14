/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  DirectDebitDebitDate,
  directDebitDebitDateSchema,
} from './directDebitDebitDate.js';

/** The merchant's effective direct debit configuration. */
export interface DirectDebitMerchantConfiguration {
  /** Identifier of the merchant in the legacy direct debit system. */
  legacyId?: string;
  /** Whether direct debit is enabled for this merchant. */
  enabled?: boolean;
  /** Monthly debit cycle — funds are pulled on either the 14th or the 27th. */
  debitDate?: DirectDebitDebitDate;
  /** Consignor code (委託者コード) assigned by the collecting bank. */
  consignorCode?: string;
  /** Transfer classification code (区分) agreed with the collecting bank. */
  classifier?: string;
  /** Name printed on the consumer's bank statement (印字名), in half-width katakana. */
  signature?: string;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitMerchantConfigurationSchema: Schema<DirectDebitMerchantConfiguration> = typedExpandoObject(
  {
    legacyId: ['legacy_id', optional(string())],
    enabled: ['enabled', optional(boolean())],
    debitDate: ['debit_date', optional(directDebitDebitDateSchema)],
    consignorCode: ['consignor_code', optional(string())],
    classifier: ['classifier', optional(string())],
    signature: ['signature', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
