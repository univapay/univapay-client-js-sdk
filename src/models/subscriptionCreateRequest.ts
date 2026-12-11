/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  ChargeCreateRequestThreeDs,
  chargeCreateRequestThreeDsSchema,
} from './chargeCreateRequestThreeDs.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import {
  SubscriptionInstallmentPlan,
  subscriptionInstallmentPlanSchema,
} from './subscriptionInstallmentPlan.js';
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

/** Request payload for creating a subscription. */
export interface SubscriptionCreateRequest {
  /** Transaction token ID authorized for recurring payments. */
  transactionTokenId: string;
  /** Amount to be charged in each cycle. */
  amount: number;
  /** ISO-4217 currency code. */
  currency: string;
  /** Optional different amount for the first charge. */
  initialAmount?: number;
  /** Subscription Period schema. */
  period?: SubscriptionPeriod;
  /** ISO-8601 Duration for custom frequency (e.g., P3D, P2M).  Cannot be used if 'period' is specified. */
  cyclicalPeriod?: string;
  /** Schedule settings applied to a subscription. */
  scheduleSettings?: SubscriptionScheduleSettings;
  /** Configuration for credit card company side installments. */
  installmentPlan?: SubscriptionInstallmentPlan;
  /** Configuration for limited-cycle subscriptions (Univapay side). */
  subscriptionPlan?: SubscriptionPlanSettings;
  /** If true, the first charge will only be an authorization (Hold). */
  firstChargeAuthorizationOnly?: boolean;
  /** ISO-8601 Duration for auto-capture if authorization only is true.  Allowed days: P1D to P6D. */
  firstChargeCaptureAfter?: string;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Charge Create Request Three Ds schema. Either supply `mode` (and optionally `redirect_endpoint`) to have Univapay run 3DS, or supply all six external-MPI fields (`authentication_value` through `transaction_status`) when 3DS authentication was already completed outside of Univapay — in that case `mode` is set to `provided` automatically and must not be sent. */
  threeDs?: ChargeCreateRequestThreeDs;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionCreateRequestSchema: Schema<SubscriptionCreateRequest> = lazy(
  () =>
    typedExpandoObject(
      {
        transactionTokenId: ['transaction_token_id', string()],
        amount: ['amount', number()],
        currency: ['currency', string()],
        initialAmount: ['initial_amount', optional(number())],
        period: ['period', optional(subscriptionPeriodSchema)],
        cyclicalPeriod: ['cyclical_period', optional(string())],
        scheduleSettings: [
          'schedule_settings',
          optional(subscriptionScheduleSettingsSchema),
        ],
        installmentPlan: [
          'installment_plan',
          optional(subscriptionInstallmentPlanSchema),
        ],
        subscriptionPlan: [
          'subscription_plan',
          optional(subscriptionPlanSettingsSchema),
        ],
        firstChargeAuthorizationOnly: [
          'first_charge_authorization_only',
          optional(boolean()),
        ],
        firstChargeCaptureAfter: [
          'first_charge_capture_after',
          optional(string()),
        ],
        metadata: ['metadata', optional(genericMetadataSchema)],
        threeDs: ['three_ds', optional(chargeCreateRequestThreeDsSchema)],
      },
      'additionalProperties',
      optional(unknown())
    )
);
