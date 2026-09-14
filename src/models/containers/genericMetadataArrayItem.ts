/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  anyOf,
  boolean,
  nullable,
  number,
  Schema,
  string,
} from '../../schema.js';

/** This is a container type for any-of types. */
export type GenericMetadataArrayItem = string | number | boolean | null;

export const genericMetadataArrayItemSchema: Schema<GenericMetadataArrayItem> = anyOf(
  [nullable(string()), number(), boolean()]
);

export namespace GenericMetadataArrayItem {
  /**
   * Validation method to narrow down union type to string | null type case.
   *
   * This is String case.
   */
  export function isNullableString(value: unknown): value is string | null {
    return value === null || typeof value === 'string';
  }

  /**
   * Validation method to narrow down union type to number type case.
   *
   * This is Number case.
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
