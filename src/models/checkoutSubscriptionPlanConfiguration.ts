/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CheckoutMoneyAmount,
  checkoutMoneyAmountSchema,
} from './checkoutMoneyAmount.js';
import {
  CheckoutPaymentType,
  checkoutPaymentTypeSchema,
} from './checkoutPaymentType.js';

/** Univapay-side subscription plan configuration applied to checkout. */
export interface CheckoutSubscriptionPlanConfiguration {
  /** Whether subscription plans are enabled. */
  enabled?: boolean;
  /** Whether fixed-cycle subscription plans are allowed. */
  fixedCycle?: boolean;
  /** Whether fixed-cycle-amount subscription plans are allowed. */
  fixedCycleAmount?: boolean;
  /** Payment types eligible for subscription plans. */
  supportedPaymentTypes?: CheckoutPaymentType[];
  /** Minimum charge amount eligible for subscription plans. `null` when unrestricted. */
  minChargeAmount?: CheckoutMoneyAmount | null;
  /** ISO-8601 period bounding the maximum payout delay for subscription settlements. `null` when unrestricted. */
  maxPayoutPeriod?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutSubscriptionPlanConfigurationSchema: Schema<CheckoutSubscriptionPlanConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        fixedCycle: ['fixed_cycle', optional(boolean())],
        fixedCycleAmount: ['fixed_cycle_amount', optional(boolean())],
        supportedPaymentTypes: [
          'supported_payment_types',
          optional(array(checkoutPaymentTypeSchema)),
        ],
        minChargeAmount: [
          'min_charge_amount',
          optional(nullable(checkoutMoneyAmountSchema)),
        ],
        maxPayoutPeriod: ['max_payout_period', optional(nullable(string()))],
      },
      'additionalProperties',
      optional(unknown())
    )
);
