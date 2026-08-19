/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, numberEnum } from '../schema.js';

/**
 * Enum for CombinedInstallmentFixedCycles
 */
export enum CombinedInstallmentFixedCycles {
  Cycles3 = 3,
  Cycles5 = 5,
  Cycles6 = 6,
  Cycles10 = 10,
  Cycles12 = 12,
  Cycles15 = 15,
  Cycles18 = 18,
  Cycles20 = 20,
  Cycles24 = 24,
}

/**
 * Schema for CombinedInstallmentFixedCycles
 */
export const combinedInstallmentFixedCyclesSchema: Schema<CombinedInstallmentFixedCycles> = numberEnum(
  CombinedInstallmentFixedCycles
);
