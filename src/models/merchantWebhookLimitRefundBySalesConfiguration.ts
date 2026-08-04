/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Refund-limiting configuration based on sales history. */
export interface MerchantWebhookLimitRefundBySalesConfiguration {
  /** Enables sales-based refund limit checks. */
  enabled?: boolean | null;
  /** Sales aggregation period used to evaluate refund limits. */
  period?: string | null;
  /** Uses a rolling window instead of fixed calendar periods. */
  rollingWindow?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookLimitRefundBySalesConfigurationSchema: Schema<MerchantWebhookLimitRefundBySalesConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    period: ['period', optional(nullable(string()))],
    rollingWindow: ['rolling_window', optional(nullable(boolean()))],
  },
  'additionalProperties',
  optional(unknown())
);
