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
  TokenCreateBankTransferData,
  tokenCreateBankTransferDataSchema,
} from '../tokenCreateBankTransferData.js';
import {
  TokenCreateCardData,
  tokenCreateCardDataSchema,
} from '../tokenCreateCardData.js';
import {
  TokenCreateKonbiniData,
  tokenCreateKonbiniDataSchema,
} from '../tokenCreateKonbiniData.js';
import {
  TokenCreateOnlineData,
  tokenCreateOnlineDataSchema,
} from '../tokenCreateOnlineData.js';
import {
  TokenCreatePaidyData,
  tokenCreatePaidyDataSchema,
} from '../tokenCreatePaidyData.js';
import {
  TokenCreateQrMerchantData,
  tokenCreateQrMerchantDataSchema,
} from '../tokenCreateQrMerchantData.js';
import {
  TokenCreateQrScanData,
  tokenCreateQrScanDataSchema,
} from '../tokenCreateQrScanData.js';

/** This is a container type for any-of types. */
export type TransactionTokenCreateRequestData =
  | TokenCreateCardData
  | TokenCreateKonbiniData
  | TokenCreateOnlineData
  | TokenCreateBankTransferData
  | TokenCreatePaidyData
  | TokenCreateQrScanData
  | TokenCreateQrMerchantData;

export const transactionTokenCreateRequestDataSchema: Schema<TransactionTokenCreateRequestData> = lazy(
  () =>
    anyOf([
      tokenCreateCardDataSchema,
      tokenCreateKonbiniDataSchema,
      tokenCreateOnlineDataSchema,
      tokenCreateBankTransferDataSchema,
      tokenCreatePaidyDataSchema,
      tokenCreateQrScanDataSchema,
      tokenCreateQrMerchantDataSchema,
    ])
);

export namespace TransactionTokenCreateRequestData {
  /**
   * Validation method to narrow down union type to TokenCreateCardData type case.
   *
   * This is TokenCreateCardData case.
   */
  export function isTokenCreateCardData(
    value: unknown
  ): value is TokenCreateCardData {
    return isMappedValueValidForSchema(value, tokenCreateCardDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenCreateKonbiniData type case.
   *
   * This is TokenCreateKonbiniData case.
   */
  export function isTokenCreateKonbiniData(
    value: unknown
  ): value is TokenCreateKonbiniData {
    return isMappedValueValidForSchema(value, tokenCreateKonbiniDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenCreateOnlineData type case.
   *
   * This is TokenCreateOnlineData case.
   */
  export function isTokenCreateOnlineData(
    value: unknown
  ): value is TokenCreateOnlineData {
    return isMappedValueValidForSchema(value, tokenCreateOnlineDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenCreateBankTransferData type case.
   *
   * This is TokenCreateBankTransferData case.
   */
  export function isTokenCreateBankTransferData(
    value: unknown
  ): value is TokenCreateBankTransferData {
    return isMappedValueValidForSchema(
      value,
      tokenCreateBankTransferDataSchema
    );
  }

  /**
   * Validation method to narrow down union type to TokenCreatePaidyData type case.
   *
   * This is TokenCreatePaidyData case.
   */
  export function isTokenCreatePaidyData(
    value: unknown
  ): value is TokenCreatePaidyData {
    return isMappedValueValidForSchema(value, tokenCreatePaidyDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenCreateQrScanData type case.
   *
   * This is TokenCreateQrScanData case.
   */
  export function isTokenCreateQrScanData(
    value: unknown
  ): value is TokenCreateQrScanData {
    return isMappedValueValidForSchema(value, tokenCreateQrScanDataSchema);
  }

  /**
   * Validation method to narrow down union type to TokenCreateQrMerchantData type case.
   *
   * This is TokenCreateQrMerchantData case.
   */
  export function isTokenCreateQrMerchantData(
    value: unknown
  ): value is TokenCreateQrMerchantData {
    return isMappedValueValidForSchema(value, tokenCreateQrMerchantDataSchema);
  }
}
