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
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  MerchantWebhookMoneyAmount,
  merchantWebhookMoneyAmountSchema,
} from './merchantWebhookMoneyAmount.js';

/** CVV confirmation rules for recurring token charges. */
export interface MerchantWebhookRecurringCvvConfirmationConfig {
  /** Enables recurring-charge CVV confirmation checks. */
  enabled?: boolean | null;
  /** Amount thresholds that trigger CVV confirmation. */
  threshold?: MerchantWebhookMoneyAmount[] | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookRecurringCvvConfirmationConfigSchema: Schema<MerchantWebhookRecurringCvvConfirmationConfig> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(nullable(boolean()))],
        threshold: [
          'threshold',
          optional(nullable(array(merchantWebhookMoneyAmountSchema))),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
