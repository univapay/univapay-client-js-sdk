/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { anyOf, boolean, number, Schema, string } from '../../schema.js';

/** This is a container type for any-of types. */
export type TransactionTokenMetadataAdditionalProperties =
  | string
  | number
  | boolean;

export const transactionTokenMetadataAdditionalPropertiesSchema: Schema<TransactionTokenMetadataAdditionalProperties> = anyOf(
  [string(), number(), boolean()]
);

export namespace TransactionTokenMetadataAdditionalProperties {
  /**
   * Validation method to narrow down union type to string type case.
   *
   * This is String case.
   */
  export function isString(value: unknown): value is string {
    return typeof value === 'string';
  }

  /**
   * Validation method to narrow down union type to number type case.
   *
   * This is Precision case.
   */
  export function isNumber(value: unknown): value is number {
    return typeof value === 'number';
  }

  /**
   * Validation method to narrow down union type to boolean type case.
   *
   * This is Boolean case.
   */
  export function isBoolean(value: unknown): value is boolean {
    return typeof value === 'boolean';
  }
}
