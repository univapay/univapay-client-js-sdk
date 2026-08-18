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
  CheckoutMoneyAmount,
  checkoutMoneyAmountSchema,
} from './checkoutMoneyAmount.js';

/** CVV re-confirmation policy applied to recurring card charges (subscriptions and tokens with recurring privilege). */
export interface RecurringCvvConfirmation {
  /** Whether CVV re-confirmation is required for recurring card charges. Resolves to `false` when not configured. */
  enabled?: boolean;
  /** Amount thresholds above which CVV re-confirmation is required. `null` when no threshold is configured. */
  threshold?: CheckoutMoneyAmount[] | null;
  additionalProperties?: Record<string, unknown>;
}

export const recurringCvvConfirmationSchema: Schema<RecurringCvvConfirmation> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        threshold: [
          'threshold',
          optional(nullable(array(checkoutMoneyAmountSchema))),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
