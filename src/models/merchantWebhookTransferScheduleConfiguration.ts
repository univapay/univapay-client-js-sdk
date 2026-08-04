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
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Transfer schedule configuration inherited by the merchant. */
export interface MerchantWebhookTransferScheduleConfiguration {
  /** ISO-8601 period before charges become payable. */
  waitPeriod?: string;
  /** Transfer period selected for payouts. */
  period?: string;
  /** Whether the first transfer period must be fully completed. */
  fullPeriodRequired?: boolean | null;
  /** Payout day of week when using weekly schedules. */
  dayOfWeek?: string | null;
  /** Week of month used by monthly schedules. */
  weekOfMonth?: number | null;
  /** Day of month used by monthly schedules. */
  dayOfMonth?: number | null;
  /** Weekly closing day for balance aggregation. */
  weeklyClosingDay?: string | null;
  /** Weekly payout day. */
  weeklyPayoutDay?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookTransferScheduleConfigurationSchema: Schema<MerchantWebhookTransferScheduleConfiguration> = typedExpandoObject(
  {
    waitPeriod: ['wait_period', optional(string())],
    period: ['period', optional(string())],
    fullPeriodRequired: ['full_period_required', optional(nullable(boolean()))],
    dayOfWeek: ['day_of_week', optional(nullable(string()))],
    weekOfMonth: ['week_of_month', optional(nullable(number()))],
    dayOfMonth: ['day_of_month', optional(nullable(number()))],
    weeklyClosingDay: ['weekly_closing_day', optional(nullable(string()))],
    weeklyPayoutDay: ['weekly_payout_day', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
