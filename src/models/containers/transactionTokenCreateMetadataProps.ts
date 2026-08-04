/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { boolean, number, oneOf, Schema, string } from '../../schema.js';

/** This is a container type for one-of types. */
export type TransactionTokenCreateMetadataProps = string | boolean | number;

export const transactionTokenCreateMetadataPropsSchema: Schema<TransactionTokenCreateMetadataProps> = oneOf(
  [string(), boolean(), number()]
);

export namespace TransactionTokenCreateMetadataProps {
  /**
   * Validation method to narrow down union type to string type case.
   *
   * This is String case.
   */
  export function isString(value: unknown): value is string {
    return typeof value === 'string';
  }

  /**
   * Validation method to narrow down union type to boolean type case.
   *
   * This is Boolean case.
   */
  export function isBoolean(value: unknown): value is boolean {
    return typeof value === 'boolean';
  }

  /**
   * Validation method to narrow down union type to number type case.
   *
   * This is Precision case.
   */
  export function isNumber(value: unknown): value is number {
    return typeof value === 'number';
  }
}
