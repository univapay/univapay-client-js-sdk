/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Card-processor capabilities available for installment payments. */
export interface CheckoutInstallmentCardProcessor {
  /** Whether revolving installment payments are allowed. */
  revolving?: boolean;
  /** Whether fixed-cycle installment payments are allowed. */
  fixedCycle?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutInstallmentCardProcessorSchema: Schema<CheckoutInstallmentCardProcessor> = typedExpandoObject(
  {
    revolving: ['revolving', optional(boolean())],
    fixedCycle: ['fixed_cycle', optional(boolean())],
  },
  'additionalProperties',
  optional(unknown())
);
