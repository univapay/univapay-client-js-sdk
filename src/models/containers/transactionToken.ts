/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';
import {
  BankTransferTransactionToken,
  bankTransferTransactionTokenSchema,
} from '../bankTransferTransactionToken.js';
import {
  CardTransactionToken,
  cardTransactionTokenSchema,
} from '../cardTransactionToken.js';
import {
  KonbiniTransactionToken,
  konbiniTransactionTokenSchema,
} from '../konbiniTransactionToken.js';
import {
  OnlineTransactionToken,
  onlineTransactionTokenSchema,
} from '../onlineTransactionToken.js';
import {
  PaidyTransactionToken,
  paidyTransactionTokenSchema,
} from '../paidyTransactionToken.js';

/** This is a container type for one-of types. */
export type TransactionToken =
  | CardTransactionToken
  | KonbiniTransactionToken
  | OnlineTransactionToken
  | BankTransferTransactionToken
  | PaidyTransactionToken;

const discriminatorMap = {
  'card': cardTransactionTokenSchema,
  'konbini': konbiniTransactionTokenSchema,
  'online': onlineTransactionTokenSchema,
  'bank_transfer': bankTransferTransactionTokenSchema,
  'paidy': paidyTransactionTokenSchema,
};

export const transactionTokenSchema: Schema<TransactionToken> = lazy(() =>
  oneOf(
    [
      cardTransactionTokenSchema,
      konbiniTransactionTokenSchema,
      onlineTransactionTokenSchema,
      bankTransferTransactionTokenSchema,
      paidyTransactionTokenSchema,
    ],
    discriminatorMap,
    'payment_type'
  )
);

export namespace TransactionToken {
  /**
   * Validation method to narrow down union type to CardTransactionToken type case.
   *
   * This is CardTransactionToken case.
   */
  export function isCardTransactionToken(
    value: unknown
  ): value is CardTransactionToken {
    return isMappedValueValidForSchema(value, cardTransactionTokenSchema);
  }

  /**
   * Validation method to narrow down union type to KonbiniTransactionToken type case.
   *
   * This is KonbiniTransactionToken case.
   */
  export function isKonbiniTransactionToken(
    value: unknown
  ): value is KonbiniTransactionToken {
    return isMappedValueValidForSchema(value, konbiniTransactionTokenSchema);
  }

  /**
   * Validation method to narrow down union type to OnlineTransactionToken type case.
   *
   * This is OnlineTransactionToken case.
   */
  export function isOnlineTransactionToken(
    value: unknown
  ): value is OnlineTransactionToken {
    return isMappedValueValidForSchema(value, onlineTransactionTokenSchema);
  }

  /**
   * Validation method to narrow down union type to BankTransferTransactionToken type case.
   *
   * This is BankTransferTransactionToken case.
   */
  export function isBankTransferTransactionToken(
    value: unknown
  ): value is BankTransferTransactionToken {
    return isMappedValueValidForSchema(
      value,
      bankTransferTransactionTokenSchema
    );
  }

  /**
   * Validation method to narrow down union type to PaidyTransactionToken type case.
   *
   * This is PaidyTransactionToken case.
   */
  export function isPaidyTransactionToken(
    value: unknown
  ): value is PaidyTransactionToken {
    return isMappedValueValidForSchema(value, paidyTransactionTokenSchema);
  }
}
