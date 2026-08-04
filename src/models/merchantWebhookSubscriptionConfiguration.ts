/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  number,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Subscription feature configuration. */
export interface MerchantWebhookSubscriptionConfiguration {
  /** Enables subscription payments. */
  enabled?: boolean | null;
  /** Number of failed charges allowed before cancellation. */
  failedChargesToCancel?: number | null;
  /** Suspends the subscription when its latest charge is canceled. */
  suspendOnCancel?: boolean | null;
  /** Allows merchants to update scheduled subscription amounts. */
  allowMerchantAmountPatch?: boolean | null;
  /** Allows merchants to update scheduled subscription due dates. */
  allowMerchantDueDatePatch?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookSubscriptionConfigurationSchema: Schema<MerchantWebhookSubscriptionConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    failedChargesToCancel: [
      'failed_charges_to_cancel',
      optional(nullable(number())),
    ],
    suspendOnCancel: ['suspend_on_cancel', optional(nullable(boolean()))],
    allowMerchantAmountPatch: [
      'allow_merchant_amount_patch',
      optional(nullable(boolean())),
    ],
    allowMerchantDueDatePatch: [
      'allow_merchant_due_date_patch',
      optional(nullable(boolean())),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
