/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  lazy,
  number,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BankTransferLedger,
  bankTransferLedgerSchema,
} from './bankTransferLedger.js';

/** Paginated list of bank transfer ledger entries. */
export interface BankTransferLedgerList {
  /** List of resources. */
  items?: BankTransferLedger[];
  /** Whether more results are available. */
  hasMore?: boolean;
  /** Total number of matching resources. */
  totalHits?: number;
  additionalProperties?: Record<string, unknown>;
}

export const bankTransferLedgerListSchema: Schema<BankTransferLedgerList> = lazy(
  () =>
    typedExpandoObject(
      {
        items: ['items', optional(array(bankTransferLedgerSchema))],
        hasMore: ['has_more', optional(boolean())],
        totalHits: ['total_hits', optional(number())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
