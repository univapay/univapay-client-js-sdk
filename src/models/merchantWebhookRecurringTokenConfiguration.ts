/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  MerchantWebhookRecurringCvvConfirmationConfig,
  merchantWebhookRecurringCvvConfirmationConfigSchema,
} from './merchantWebhookRecurringCvvConfirmationConfig.js';

/** Recurring token configuration inherited by the merchant. */
export interface MerchantWebhookRecurringTokenConfiguration {
  /** Merchant recurring-token privilege. */
  recurringType?: string | null;
  /** ISO-8601 interval after which a recurring token can be used again. */
  chargeWaitPeriod?: string | null;
  /** CVV confirmation rules for recurring token charges. */
  cardChargeCvvConfirmation?: MerchantWebhookRecurringCvvConfirmationConfig;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookRecurringTokenConfigurationSchema: Schema<MerchantWebhookRecurringTokenConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        recurringType: ['recurring_type', optional(nullable(string()))],
        chargeWaitPeriod: ['charge_wait_period', optional(nullable(string()))],
        cardChargeCvvConfirmation: [
          'card_charge_cvv_confirmation',
          optional(merchantWebhookRecurringCvvConfirmationConfigSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
