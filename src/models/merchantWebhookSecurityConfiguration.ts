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
import {
  MerchantWebhookLimitChargeByCardConfiguration,
  merchantWebhookLimitChargeByCardConfigurationSchema,
} from './merchantWebhookLimitChargeByCardConfiguration.js';
import {
  MerchantWebhookLimitRefundBySalesConfiguration,
  merchantWebhookLimitRefundBySalesConfigurationSchema,
} from './merchantWebhookLimitRefundBySalesConfiguration.js';
import {
  RestrictIpAfterFailedChargeConfig,
  restrictIpAfterFailedChargeConfigSchema,
} from './restrictIpAfterFailedChargeConfig.js';

/** Merchant-level fraud and refund safety settings. */
export interface MerchantWebhookSecurityConfiguration {
  /** ISO-8601 duration between card charge attempts. */
  cardChargeCooldown?: string | null;
  /** ISO-8601 duration between subscription charge attempts. */
  subscriptionCooldown?: string | null;
  /** ISO-8601 duration for reusing an idempotent card charge key. */
  idempotentCardChargeCooldown?: string | null;
  /** ISO-8601 duration for reusing an idempotent subscription key. */
  idempotentSubscriptionCooldown?: string | null;
  /** IP restriction policy applied after repeated failed charges. */
  restrictIpAfterFailedCharge?: RestrictIpAfterFailedChargeConfig;
  /** Look-back period used to review suspicious login activity. */
  inspectSuspiciousLoginAfter?: string | null;
  /** Maximum refund-to-sales percentage allowed before restriction. */
  refundPercentLimit?: number | null;
  /** Per-card velocity limit configuration. */
  limitChargeByCardConfiguration?: MerchantWebhookLimitChargeByCardConfiguration;
  /** Requires confirmation before protected refund actions proceed. */
  confirmationRequired?: boolean | null;
  /** Minimum refund amount, in minor units, subject to confirmation checks. */
  minRefundThreshold?: number | null;
  /** Refund-limiting configuration based on sales history. */
  limitRefundBySales?: MerchantWebhookLimitRefundBySalesConfiguration;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookSecurityConfigurationSchema: Schema<MerchantWebhookSecurityConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        cardChargeCooldown: [
          'card_charge_cooldown',
          optional(nullable(string())),
        ],
        subscriptionCooldown: [
          'subscription_cooldown',
          optional(nullable(string())),
        ],
        idempotentCardChargeCooldown: [
          'idempotent_card_charge_cooldown',
          optional(nullable(string())),
        ],
        idempotentSubscriptionCooldown: [
          'idempotent_subscription_cooldown',
          optional(nullable(string())),
        ],
        restrictIpAfterFailedCharge: [
          'restrict_ip_after_failed_charge',
          optional(restrictIpAfterFailedChargeConfigSchema),
        ],
        inspectSuspiciousLoginAfter: [
          'inspect_suspicious_login_after',
          optional(nullable(string())),
        ],
        refundPercentLimit: [
          'refund_percent_limit',
          optional(nullable(number())),
        ],
        limitChargeByCardConfiguration: [
          'limit_charge_by_card_configuration',
          optional(merchantWebhookLimitChargeByCardConfigurationSchema),
        ],
        confirmationRequired: [
          'confirmation_required',
          optional(nullable(boolean())),
        ],
        minRefundThreshold: [
          'min_refund_threshold',
          optional(nullable(number())),
        ],
        limitRefundBySales: [
          'limit_refund_by_sales',
          optional(merchantWebhookLimitRefundBySalesConfigurationSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
