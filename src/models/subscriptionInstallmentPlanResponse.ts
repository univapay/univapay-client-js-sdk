/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  number,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CombinedInstallmentFixedCycles,
  combinedInstallmentFixedCyclesSchema,
} from './combinedInstallmentFixedCycles.js';
import {
  CombinedPlanType,
  combinedPlanTypeSchema,
} from './combinedPlanType.js';

/** Installment plan applied to the subscription, as returned by the API. Covers both card-network installment plans (`revolving`, `fixed_cycles`) and legacy fixed-amount installment plans (`fixed_cycle_amount`). */
export interface SubscriptionInstallmentPlanResponse {
  /** Plan type selector. */
  planType?: CombinedPlanType;
  /** Number of installment cycles. Present when plan_type is fixed_cycles. */
  fixedCycles?: CombinedInstallmentFixedCycles | null;
  /** Amount charged in each cycle for the fixed_cycle_amount plan type, in the smallest currency unit. Present when plan_type is fixed_cycle_amount. Note the plural `fixed_cycles_amount` key differs from `subscription_plan`'s singular `fixed_cycle_amount`. */
  fixedCyclesAmount?: number | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionInstallmentPlanResponseSchema: Schema<SubscriptionInstallmentPlanResponse> = typedExpandoObject(
  {
    planType: ['plan_type', optional(combinedPlanTypeSchema)],
    fixedCycles: [
      'fixed_cycles',
      optional(nullable(combinedInstallmentFixedCyclesSchema)),
    ],
    fixedCyclesAmount: ['fixed_cycles_amount', optional(nullable(number()))],
  },
  'additionalProperties',
  optional(unknown())
);
