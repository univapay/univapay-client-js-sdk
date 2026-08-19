/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CombinedPlanType
 */
export enum CombinedPlanType {
  Revolving = 'revolving',
  FixedCycles = 'fixed_cycles',
  FixedCycleAmount = 'fixed_cycle_amount',
}

/**
 * Schema for CombinedPlanType
 */
export const combinedPlanTypeSchema: Schema<CombinedPlanType> = stringEnum(
  CombinedPlanType
);
