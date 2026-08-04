/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for InstallmentPlanType
 */
export enum InstallmentPlanType {
  Revolving = 'revolving',
  FixedCycles = 'fixed_cycles',
}

/**
 * Schema for InstallmentPlanType
 */
export const installmentPlanTypeSchema: Schema<InstallmentPlanType> = stringEnum(
  InstallmentPlanType
);
