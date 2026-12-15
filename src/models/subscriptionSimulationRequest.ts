/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  SubscriptionScheduleSettings,
  subscriptionScheduleSettingsSchema,
} from './subscriptionScheduleSettings.js';
import {
  SubscriptionSimulationPeriod,
  subscriptionSimulationPeriodSchema,
} from './subscriptionSimulationPeriod.js';
import {
  SubscriptionSimulationPlanSettings,
  subscriptionSimulationPlanSettingsSchema,
} from './subscriptionSimulationPlanSettings.js';
import {
  TransactionTokenPaymentType,
  transactionTokenPaymentTypeSchema,
} from './transactionTokenPaymentType.js';

/** Request payload for simulating a subscription payment schedule without creating a live subscription. Specify exactly one of 'period' or 'cyclical_period' to define the billing frequency. 'installment_plan' and 'subscription_plan' are mutually exclusive — specify at most one to model a limited-cycle schedule. */
export interface SubscriptionSimulationRequest {
  /** Amount to be charged in each cycle. With a `subscription_plan` or `installment_plan`, the plan's total amount. Must be a positive integer. */
  amount: number;
  /** ISO-4217 currency code. */
  currency: string;
  /** Transaction Token Payment Type schema. */
  paymentType: TransactionTokenPaymentType;
  /** Optional different amount for the first charge. Must be zero or greater. */
  initialAmount?: number;
  /** Billing frequency for the simulated schedule. Same values as `SubscriptionPeriod`. */
  period?: SubscriptionSimulationPeriod;
  /** ISO-8601 Duration for custom frequency (e.g., P3D, P2M). Cannot be used together with 'period' — specify exactly one of the two. */
  cyclicalPeriod?: string;
  /** Schedule settings applied to a subscription. */
  scheduleSettings: SubscriptionScheduleSettings;
  /** Cycle-limiting plan configuration used to simulate an installment plan or a Univapay-side subscription plan. */
  installmentPlan?: SubscriptionSimulationPlanSettings;
  /** Cycle-limiting plan configuration used to simulate an installment plan or a Univapay-side subscription plan. */
  subscriptionPlan?: SubscriptionSimulationPlanSettings;
  /** Whether only direct currency processing is allowed. */
  onlyDirectCurrency?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionSimulationRequestSchema: Schema<SubscriptionSimulationRequest> = lazy(
  () =>
    typedExpandoObject(
      {
        amount: ['amount', number()],
        currency: ['currency', string()],
        paymentType: ['payment_type', transactionTokenPaymentTypeSchema],
        initialAmount: ['initial_amount', optional(number())],
        period: ['period', optional(subscriptionSimulationPeriodSchema)],
        cyclicalPeriod: ['cyclical_period', optional(string())],
        scheduleSettings: [
          'schedule_settings',
          subscriptionScheduleSettingsSchema,
        ],
        installmentPlan: [
          'installment_plan',
          optional(subscriptionSimulationPlanSettingsSchema),
        ],
        subscriptionPlan: [
          'subscription_plan',
          optional(subscriptionSimulationPlanSettingsSchema),
        ],
        onlyDirectCurrency: ['only_direct_currency', optional(boolean())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
