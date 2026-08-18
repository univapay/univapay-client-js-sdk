/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionSimulationPeriod
 */
export enum SubscriptionSimulationPeriod {
  Daily = 'daily',
  Weekly = 'weekly',
  Biweekly = 'biweekly',
  Monthly = 'monthly',
  Bimonthly = 'bimonthly',
  Quarterly = 'quarterly',
  Semiannually = 'semiannually',
  Annually = 'annually',
}

/**
 * Schema for SubscriptionSimulationPeriod
 */
export const subscriptionSimulationPeriodSchema: Schema<SubscriptionSimulationPeriod> = stringEnum(
  SubscriptionSimulationPeriod
);
