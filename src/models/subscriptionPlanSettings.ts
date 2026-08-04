/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  number,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  PlanSettingsType,
  planSettingsTypeSchema,
} from './planSettingsType.js';

/** Configuration for limited-cycle subscriptions (Univapay side). */
export interface SubscriptionPlanSettings {
  /** Plan type selector. */
  planType?: PlanSettingsType;
  /** Number of cycles for fixed_cycles plan. */
  fixedCycles?: number;
  /** Total target amount for fixed_cycle_amount plan. */
  fixedCycleAmount?: number;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionPlanSettingsSchema: Schema<SubscriptionPlanSettings> = typedExpandoObject(
  {
    planType: ['plan_type', optional(planSettingsTypeSchema)],
    fixedCycles: ['fixed_cycles', optional(number())],
    fixedCycleAmount: ['fixed_cycle_amount', optional(number())],
  },
  'additionalProperties',
  optional(unknown())
);
