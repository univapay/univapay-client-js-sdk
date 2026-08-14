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
  DirectDebitBankTransfer,
  directDebitBankTransferSchema,
} from './directDebitBankTransfer.js';

/** Paginated list of direct debit bank transfers. */
export interface DirectDebitBankTransferList {
  /** List of resources. */
  items?: DirectDebitBankTransfer[];
  /** Whether more results are available. */
  hasMore?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const directDebitBankTransferListSchema: Schema<DirectDebitBankTransferList> = lazy(
  () =>
    typedExpandoObject(
      {
        items: ['items', optional(array(directDebitBankTransferSchema))],
        hasMore: ['has_more', optional(boolean())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
