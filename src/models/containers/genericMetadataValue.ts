/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  anyOf,
  array,
  boolean,
  number,
  Schema,
  string,
  unknown,
} from '../../schema.js';

/** This is a container type for any-of types. */
export type GenericMetadataValue = string | number | boolean | unknown[];

export const genericMetadataValueSchema: Schema<GenericMetadataValue> = anyOf([
  string(),
  number(),
  boolean(),
  array(unknown()),
]);

export namespace GenericMetadataValue {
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

  /**
   * Validation method to narrow down union type to unknown[] type case.
   *
   * This is Array of Object case.
   */
  export function isArrayOfUnknown(value: unknown): value is unknown[] {
    return Array.isArray(value);
  }
}
