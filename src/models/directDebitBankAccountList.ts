/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  DirectDebitBankAccount,
  directDebitBankAccountSchema,
} from './directDebitBankAccount.js';

/** Paginated list of direct debit bank accounts. */
export interface DirectDebitBankAccountList {
  /** List of resources. */
  items?: DirectDebitBankAccount[];
  /** Whether more results are available. */
  hasMore?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankAccountListSchema: Schema<DirectDebitBankAccountList> = lazy(
  () =>
    typedExpandoObject(
      {
        items: ['items', optional(array(directDebitBankAccountSchema))],
        hasMore: ['has_more', optional(boolean())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
