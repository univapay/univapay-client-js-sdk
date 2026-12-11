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
  SubscriptionInstallmentPlanResponse,
  subscriptionInstallmentPlanResponseSchema,
} from './subscriptionInstallmentPlanResponse.js';
import {
  SubscriptionNextPayment,
  subscriptionNextPaymentSchema,
} from './subscriptionNextPayment.js';
import {
  SubscriptionPeriod,
  subscriptionPeriodSchema,
} from './subscriptionPeriod.js';
import {
  SubscriptionPlanSettings,
  subscriptionPlanSettingsSchema,
} from './subscriptionPlanSettings.js';
import {
  SubscriptionScheduleSettings,
  subscriptionScheduleSettingsSchema,
} from './subscriptionScheduleSettings.js';
import {
  SubscriptionStatus,
  subscriptionStatusSchema,
} from './subscriptionStatus.js';
import {
  SubscriptionThreeDs,
  subscriptionThreeDsSchema,
} from './subscriptionThreeDs.js';
import {
  SubscriptionUserData,
  subscriptionUserDataSchema,
} from './subscriptionUserData.js';

/** Subscription entry returned in list responses. */
export interface SubscriptionListItem {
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
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Charge Mode schema. */
  mode?: ChargeMode;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** 3-D Secure configuration and redirect details applied to the subscription's payments. */
  threeDs?: SubscriptionThreeDs;
  /** Subscription Period schema. */
  period?: SubscriptionPeriod;
  /** ISO-8601 Duration for a custom billing frequency (e.g., P3D, P1M), returned instead of `period` when the subscription uses a custom cycle length rather than one of the fixed period presets. Mutually exclusive with `period` — exactly one of the two is present. */
  cyclicalPeriod?: string | null;
  /** Next scheduled payment details for a subscription. */
  nextPayment?: SubscriptionNextPayment;
  /** Number of remaining billing cycles before the subscription completes. Only present for cycle-limited plans (`subscription_plan` or `installment_plan`); `null` for indefinite subscriptions. */
  cyclesLeft?: number | null;
  /** Configuration for limited-cycle subscriptions (Univapay side). */
  subscriptionPlan?: SubscriptionPlanSettings;
  /** Installment plan applied to the subscription, as returned by the API. Covers both card-network installment plans (`revolving`, `fixed_cycles`) and legacy fixed-amount installment plans (`fixed_cycle_amount`). */
  installmentPlan?: SubscriptionInstallmentPlanResponse;
  /** Identifier of the charge associated with the subscription's installment plan. Only present when `installment_plan` is set. */
  chargeId?: string | null;
  /** Remaining amount to be charged over the life of the plan, in the smallest currency unit. Only present for cycle-limited plans. */
  amountLeft?: number | null;
  /** `amount_left` formatted for display. */
  amountLeftFormatted?: number | null;
  /** Merchant display name. */
  merchantName?: string;
  /** Store display name. */
  storeName?: string;
  /** Payment method type. */
  paymentType?: string;
  /** Next payment date value. */
  nextPaymentDate?: string;
  /** Customer-facing payment method summary data. */
  userData?: SubscriptionUserData;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionListItemSchema: Schema<SubscriptionListItem> = lazy(
  () =>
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
        threeDs: ['three_ds', optional(subscriptionThreeDsSchema)],
        period: ['period', optional(subscriptionPeriodSchema)],
        cyclicalPeriod: ['cyclical_period', optional(nullable(string()))],
        nextPayment: ['next_payment', optional(subscriptionNextPaymentSchema)],
        cyclesLeft: ['cycles_left', optional(nullable(number()))],
        subscriptionPlan: [
          'subscription_plan',
          optional(subscriptionPlanSettingsSchema),
        ],
        installmentPlan: [
          'installment_plan',
          optional(subscriptionInstallmentPlanResponseSchema),
        ],
        chargeId: ['charge_id', optional(nullable(string()))],
        amountLeft: ['amount_left', optional(nullable(number()))],
        amountLeftFormatted: [
          'amount_left_formatted',
          optional(nullable(number())),
        ],
        merchantName: ['merchant_name', optional(string())],
        storeName: ['store_name', optional(string())],
        paymentType: ['payment_type', optional(string())],
        nextPaymentDate: ['next_payment_date', optional(string())],
        userData: ['user_data', optional(subscriptionUserDataSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
