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
  /** Amount charged in each cycle for the fixed_cycle_amount plan. The subscription `amount` is the plan total. */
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
