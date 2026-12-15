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
  SimulationPlanSettingsType,
  simulationPlanSettingsTypeSchema,
} from './simulationPlanSettingsType.js';

/** Cycle-limiting plan configuration used to simulate an installment plan or a Univapay-side subscription plan. */
export interface SubscriptionSimulationPlanSettings {
  /** Plan type selector. */
  planType?: SimulationPlanSettingsType;
  /** Number of cycles for the fixed_cycles plan. Must be greater than 1. */
  fixedCycles?: number;
  /** Amount charged in each cycle for the fixed_cycle_amount plan. Must not exceed `amount`, the plan total. */
  fixedCycleAmount?: number;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionSimulationPlanSettingsSchema: Schema<SubscriptionSimulationPlanSettings> = typedExpandoObject(
  {
    planType: ['plan_type', optional(simulationPlanSettingsTypeSchema)],
    fixedCycles: ['fixed_cycles', optional(number())],
    fixedCycleAmount: ['fixed_cycle_amount', optional(number())],
  },
  'additionalProperties',
  optional(unknown())
);
