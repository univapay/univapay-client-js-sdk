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
  MerchantWebhookMoneyAmount,
  merchantWebhookMoneyAmountSchema,
} from './merchantWebhookMoneyAmount.js';

/** Subscription plan configuration. */
export interface MerchantWebhookSubscriptionPlanConfiguration {
  /** Enables limited-cycle subscription plans. */
  enabled?: boolean | null;
  /** Allows plans limited by a fixed number of cycles. */
  fixedCycle?: boolean | null;
  /** Allows plans limited by a total target amount. */
  fixedCycleAmount?: boolean | null;
  /** Payment types that can use subscription plans. */
  supportedPaymentTypes?: string[] | null;
  /** Monetary amount object serialized by backend config models. */
  minChargeAmount?: MerchantWebhookMoneyAmount;
  /** Maximum payout delay allowed for subscription plan settlements. */
  maxPayoutPeriod?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookSubscriptionPlanConfigurationSchema: Schema<MerchantWebhookSubscriptionPlanConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(nullable(boolean()))],
        fixedCycle: ['fixed_cycle', optional(nullable(boolean()))],
        fixedCycleAmount: ['fixed_cycle_amount', optional(nullable(boolean()))],
        supportedPaymentTypes: [
          'supported_payment_types',
          optional(nullable(array(string()))),
        ],
        minChargeAmount: [
          'min_charge_amount',
          optional(merchantWebhookMoneyAmountSchema),
        ],
        maxPayoutPeriod: ['max_payout_period', optional(nullable(string()))],
      },
      'additionalProperties',
      optional(unknown())
    )
);
