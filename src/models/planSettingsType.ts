/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for PlanSettingsType
 */
export enum PlanSettingsType {
  FixedCycles = 'fixed_cycles',
  FixedCycleAmount = 'fixed_cycle_amount',
}

/**
 * Schema for PlanSettingsType
 */
export const planSettingsTypeSchema: Schema<PlanSettingsType> = stringEnum(
  PlanSettingsType
);
