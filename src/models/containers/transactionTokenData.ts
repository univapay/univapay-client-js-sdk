/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  anyOf,
  isMappedValueValidForSchema,
  lazy,
  Schema,
} from '../../schema.js';
import {
  TokenResponseBankTransferData,
  tokenResponseBankTransferDataSchema,
} from '../tokenResponseBankTransferData.js';
import {
  TokenResponseCardData,
  tokenResponseCardDataSchema,
} from '../tokenResponseCardData.js';
import {
  TokenResponseKonbiniData,
  tokenResponseKonbiniDataSchema,
} from '../tokenResponseKonbiniData.js';
import {
  TokenResponseOnlineData,
  tokenResponseOnlineDataSchema,
} from '../tokenResponseOnlineData.js';

/** This is a container type for any-of types. */
export type TransactionTokenData =
  | TokenResponseCardData
  | TokenResponseKonbiniData
  | TokenResponseOnlineData
  | TokenResponseBankTransferData;

export const transactionTokenDataSchema: Schema<TransactionTokenData> = lazy(
  () =>
    anyOf([
      tokenResponseCardDataSchema,
      tokenResponseKonbiniDataSchema,
      tokenResponseOnlineDataSchema,
      tokenResponseBankTransferDataSchema,
    ])
);

export namespace TransactionTokenData {
  /**
   * Validation method to narrow down union type to TokenResponseCardData type case.
   *
   * This is TokenResponseCardData case.
   */
  export function isTokenResponseCardData(
    value: unknown
  ): value is TokenResponseCardData {
    return isMappedValueValidForSchema(value, tokenResponseCardDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenResponseKonbiniData type case.
   *
   * This is TokenResponseKonbiniData case.
   */
  export function isTokenResponseKonbiniData(
    value: unknown
  ): value is TokenResponseKonbiniData {
    return isMappedValueValidForSchema(value, tokenResponseKonbiniDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenResponseOnlineData type case.
   *
   * This is TokenResponseOnlineData case.
   */
  export function isTokenResponseOnlineData(
    value: unknown
  ): value is TokenResponseOnlineData {
    return isMappedValueValidForSchema(value, tokenResponseOnlineDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenResponseBankTransferData type case.
   *
   * This is TokenResponseBankTransferData case.
   */
  export function isTokenResponseBankTransferData(
    value: unknown
  ): value is TokenResponseBankTransferData {
    return isMappedValueValidForSchema(
      value,
      tokenResponseBankTransferDataSchema
    );
  }
}
