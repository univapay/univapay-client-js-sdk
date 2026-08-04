/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { ChargeMode, chargeModeSchema } from './chargeMode.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import {
  SubscriptionNextPayment,
  subscriptionNextPaymentSchema,
} from './subscriptionNextPayment.js';
import {
  SubscriptionPeriod,
  subscriptionPeriodSchema,
} from './subscriptionPeriod.js';
import {
  SubscriptionScheduleSettings,
  subscriptionScheduleSettingsSchema,
} from './subscriptionScheduleSettings.js';
import {
  SubscriptionStatus,
  subscriptionStatusSchema,
} from './subscriptionStatus.js';

/** The Subscription object represents a recurring payment schedule. */
export interface Subscription {
  /** Unique identifier. */
  id?: string;
  /** Store identifier. */
  storeId?: string;
  /** Transaction token identifier. */
  transactionTokenId?: string;
  /** Amount in the smallest currency unit. */
  amount?: number;
  /** ISO-4217 currency code. */
  currency?: string;
  /** Amount formatted for display. */
  amountFormatted?: number;
  /** Initial amount in the smallest currency unit. */
  initialAmount?: number | null;
  /** Initial amount formatted for display. */
  initialAmountFormatted?: number | null;
  /** Timestamp when recurring cycles begin. */
  subsequentCyclesStart?: string | null;
  /** Schedule settings applied to a subscription. */
  scheduleSettings?: SubscriptionScheduleSettings;
  /** Whether only direct currency processing is allowed. */
  onlyDirectCurrency?: boolean;
  /** ISO-8601 Duration (e.g., P3D). */
  firstChargeCaptureAfter?: string | null;
  /** Whether the first charge is authorization-only. */
  firstChargeAuthorizationOnly?: boolean;
  /** Subscription Status schema. */
  status?: SubscriptionStatus;
  /** A free-form dictionary for custom metadata. */
  metadata?: GenericMetadata;
  /** Charge Mode schema. */
  mode?: ChargeMode;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Subscription Period schema. */
  period?: SubscriptionPeriod;
  /** Next scheduled payment details for a subscription. */
  nextPayment?: SubscriptionNextPayment;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionSchema: Schema<Subscription> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      storeId: ['store_id', optional(string())],
      transactionTokenId: ['transaction_token_id', optional(string())],
      amount: ['amount', optional(number())],
      currency: ['currency', optional(string())],
      amountFormatted: ['amount_formatted', optional(number())],
      initialAmount: ['initial_amount', optional(nullable(number()))],
      initialAmountFormatted: [
        'initial_amount_formatted',
        optional(nullable(number())),
      ],
      subsequentCyclesStart: [
        'subsequent_cycles_start',
        optional(nullable(string())),
      ],
      scheduleSettings: [
        'schedule_settings',
        optional(subscriptionScheduleSettingsSchema),
      ],
      onlyDirectCurrency: ['only_direct_currency', optional(boolean())],
      firstChargeCaptureAfter: [
        'first_charge_capture_after',
        optional(nullable(string())),
      ],
      firstChargeAuthorizationOnly: [
        'first_charge_authorization_only',
        optional(boolean()),
      ],
      status: ['status', optional(subscriptionStatusSchema)],
      metadata: ['metadata', optional(genericMetadataSchema)],
      mode: ['mode', optional(chargeModeSchema)],
      createdOn: ['created_on', optional(string())],
      period: ['period', optional(subscriptionPeriodSchema)],
      nextPayment: ['next_payment', optional(subscriptionNextPaymentSchema)],
    },
    'additionalProperties',
    optional(unknown())
  )
);
