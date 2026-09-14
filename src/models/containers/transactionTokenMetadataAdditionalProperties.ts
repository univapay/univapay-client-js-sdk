/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  anyOf,
  array,
  boolean,
  isMappedValueValidForSchema,
  lazy,
  nullable,
  number,
  Schema,
  string,
} from '../../schema.js';
import {
  GenericMetadataArrayItem,
  genericMetadataArrayItemSchema,
} from './genericMetadataArrayItem.js';

/** This is a container type for any-of types. */
export type TransactionTokenMetadataAdditionalProperties =
  | string
  | number
  | boolean
  | GenericMetadataArrayItem[]
  | null;

export const transactionTokenMetadataAdditionalPropertiesSchema: Schema<TransactionTokenMetadataAdditionalProperties> = lazy(
  () =>
    anyOf([
      nullable(string()),
      number(),
      boolean(),
      array(genericMetadataArrayItemSchema),
    ])
);

export namespace TransactionTokenMetadataAdditionalProperties {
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

  /**
   * Validation method to narrow down union type to GenericMetadataArrayItem[] type case.
   *
   * This is Array of GenericMetadataArrayItem case.
   */
  export function isArrayOfGenericMetadataArrayItem(
    value: unknown
  ): value is GenericMetadataArrayItem[] {
    if (!Array.isArray(value)) {
      return false;
    }
    return isMappedValueValidForSchema(
      value,
      array(genericMetadataArrayItemSchema)
    );
  }
}
