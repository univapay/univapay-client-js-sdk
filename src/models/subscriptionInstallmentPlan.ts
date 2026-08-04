/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { optional, Schema, typedExpandoObject, unknown } from '../schema.js';
import {
  InstallmentFixedCycles,
  installmentFixedCyclesSchema,
} from './installmentFixedCycles.js';
import {
  InstallmentPlanType,
  installmentPlanTypeSchema,
} from './installmentPlanType.js';

/** Configuration for credit card company side installments. */
export interface SubscriptionInstallmentPlan {
  /** Plan type selector. */
  planType?: InstallmentPlanType;
  /** Required if plan_type is fixed_cycles. */
  fixedCycles?: InstallmentFixedCycles;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionInstallmentPlanSchema: Schema<SubscriptionInstallmentPlan> = typedExpandoObject(
  {
    planType: ['plan_type', optional(installmentPlanTypeSchema)],
    fixedCycles: ['fixed_cycles', optional(installmentFixedCyclesSchema)],
  },
  'additionalProperties',
  optional(unknown())
);
