/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Card-processor capabilities available for installment payments. */
export interface CardProcessorInstallmentConfig {
  /** Allows revolving payments through supported processors. */
  revolving?: boolean | null;
  /** Allows fixed-cycle installment payments through supported processors. */
  fixedCycle?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const cardProcessorInstallmentConfigSchema: Schema<CardProcessorInstallmentConfig> = typedExpandoObject(
  {
    revolving: ['revolving', optional(nullable(boolean()))],
    fixedCycle: ['fixed_cycle', optional(nullable(boolean()))],
  },
  'additionalProperties',
  optional(unknown())
);
