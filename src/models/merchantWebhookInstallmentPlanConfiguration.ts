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
  CardProcessorInstallmentConfig,
  cardProcessorInstallmentConfigSchema,
} from './cardProcessorInstallmentConfig.js';
import {
  MerchantWebhookMoneyAmount,
  merchantWebhookMoneyAmountSchema,
} from './merchantWebhookMoneyAmount.js';

/** Installment plan configuration. */
export interface MerchantWebhookInstallmentPlanConfiguration {
  /** Enables installment plan features for eligible payments. */
  enabled?: boolean | null;
  /** Card-processor capabilities available for installment payments. */
  cardProcessor?: CardProcessorInstallmentConfig;
  /** Payment types that can use installment plans. */
  supportedPaymentTypes?: string[] | null;
  /** Monetary amount object serialized by backend config models. */
  minChargeAmount?: MerchantWebhookMoneyAmount;
  /** Maximum payout delay allowed for installment settlements. */
  maxPayoutPeriod?: string | null;
  /** Restricts installment use to processor-backed flows. */
  onlyWithProcessor?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookInstallmentPlanConfigurationSchema: Schema<MerchantWebhookInstallmentPlanConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(nullable(boolean()))],
        cardProcessor: [
          'card_processor',
          optional(cardProcessorInstallmentConfigSchema),
        ],
        supportedPaymentTypes: [
          'supported_payment_types',
          optional(nullable(array(string()))),
        ],
        minChargeAmount: [
          'min_charge_amount',
          optional(merchantWebhookMoneyAmountSchema),
        ],
        maxPayoutPeriod: ['max_payout_period', optional(nullable(string()))],
        onlyWithProcessor: [
          'only_with_processor',
          optional(nullable(boolean())),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
