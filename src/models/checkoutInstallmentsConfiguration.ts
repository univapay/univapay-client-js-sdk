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
  CheckoutInstallmentCardProcessor,
  checkoutInstallmentCardProcessorSchema,
} from './checkoutInstallmentCardProcessor.js';
import {
  CheckoutMoneyAmount,
  checkoutMoneyAmountSchema,
} from './checkoutMoneyAmount.js';
import {
  CheckoutPaymentType,
  checkoutPaymentTypeSchema,
} from './checkoutPaymentType.js';

/** Installment plan configuration applied to checkout. */
export interface CheckoutInstallmentsConfiguration {
  /** Whether installment plans are enabled. */
  enabled?: boolean;
  /** Card-processor capabilities available for installment payments. */
  cardProcessor?: CheckoutInstallmentCardProcessor;
  /** Payment types eligible for installment plans. */
  supportedPaymentTypes?: CheckoutPaymentType[];
  /** Minimum charge amount eligible for installment plans. `null` when unrestricted. */
  minChargeAmount?: CheckoutMoneyAmount | null;
  /** ISO-8601 period bounding the maximum payout delay for installment settlements. `null` when unrestricted. */
  maxPayoutPeriod?: string | null;
  /** Whether installment plans are restricted to processor-backed flows. Always `true` — retained for backwards compatibility. */
  onlyWithProcessor?: boolean;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutInstallmentsConfigurationSchema: Schema<CheckoutInstallmentsConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        cardProcessor: [
          'card_processor',
          optional(checkoutInstallmentCardProcessorSchema),
        ],
        supportedPaymentTypes: [
          'supported_payment_types',
          optional(array(checkoutPaymentTypeSchema)),
        ],
        minChargeAmount: [
          'min_charge_amount',
          optional(nullable(checkoutMoneyAmountSchema)),
        ],
        maxPayoutPeriod: ['max_payout_period', optional(nullable(string()))],
        onlyWithProcessor: ['only_with_processor', optional(boolean())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
