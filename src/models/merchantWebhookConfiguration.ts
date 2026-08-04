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
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  MerchantWebhookBankTransferConfiguration,
  merchantWebhookBankTransferConfigurationSchema,
} from './merchantWebhookBankTransferConfiguration.js';
import {
  MerchantWebhookCardBrandPercentFees,
  merchantWebhookCardBrandPercentFeesSchema,
} from './merchantWebhookCardBrandPercentFees.js';
import {
  MerchantWebhookCardConfiguration,
  merchantWebhookCardConfigurationSchema,
} from './merchantWebhookCardConfiguration.js';
import {
  MerchantWebhookCheckoutConfiguration,
  merchantWebhookCheckoutConfigurationSchema,
} from './merchantWebhookCheckoutConfiguration.js';
import {
  MerchantWebhookConvenienceConfiguration,
  merchantWebhookConvenienceConfigurationSchema,
} from './merchantWebhookConvenienceConfiguration.js';
import {
  MerchantWebhookCustomerManagementConfiguration,
  merchantWebhookCustomerManagementConfigurationSchema,
} from './merchantWebhookCustomerManagementConfiguration.js';
import {
  MerchantWebhookInstallmentPlanConfiguration,
  merchantWebhookInstallmentPlanConfigurationSchema,
} from './merchantWebhookInstallmentPlanConfiguration.js';
import {
  MerchantWebhookMoneyAmount,
  merchantWebhookMoneyAmountSchema,
} from './merchantWebhookMoneyAmount.js';
import {
  MerchantWebhookOnlineConfiguration,
  merchantWebhookOnlineConfigurationSchema,
} from './merchantWebhookOnlineConfiguration.js';
import {
  MerchantWebhookPaidyConfiguration,
  merchantWebhookPaidyConfigurationSchema,
} from './merchantWebhookPaidyConfiguration.js';
import {
  MerchantWebhookQrMerchantConfiguration,
  merchantWebhookQrMerchantConfigurationSchema,
} from './merchantWebhookQrMerchantConfiguration.js';
import {
  MerchantWebhookQrScanConfiguration,
  merchantWebhookQrScanConfigurationSchema,
} from './merchantWebhookQrScanConfiguration.js';
import {
  MerchantWebhookRecurringTokenConfiguration,
  merchantWebhookRecurringTokenConfigurationSchema,
} from './merchantWebhookRecurringTokenConfiguration.js';
import {
  MerchantWebhookSecurityConfiguration,
  merchantWebhookSecurityConfigurationSchema,
} from './merchantWebhookSecurityConfiguration.js';
import {
  MerchantWebhookSubscriptionConfiguration,
  merchantWebhookSubscriptionConfigurationSchema,
} from './merchantWebhookSubscriptionConfiguration.js';
import {
  MerchantWebhookSubscriptionPlanConfiguration,
  merchantWebhookSubscriptionPlanConfigurationSchema,
} from './merchantWebhookSubscriptionPlanConfiguration.js';
import {
  MerchantWebhookTransferScheduleConfiguration,
  merchantWebhookTransferScheduleConfigurationSchema,
} from './merchantWebhookTransferScheduleConfiguration.js';
import {
  MerchantWebhookUserTransactionsConfiguration,
  merchantWebhookUserTransactionsConfigurationSchema,
} from './merchantWebhookUserTransactionsConfiguration.js';

/** Merchant configuration object serialized by gyron-payments-api. */
export interface MerchantWebhookConfiguration {
  /** Default percent fee applied when no card-brand override exists. */
  percentFee?: number | null;
  /** Flat fee overrides by currency. */
  flatFees?: MerchantWebhookMoneyAmount[];
  /** Merchant logo URL. */
  logoUrl?: string | null;
  /** Merchant country code. */
  country?: string | null;
  /** Merchant default language. */
  language?: string | null;
  /** Merchant display time zone. */
  displayTimeZone?: string | null;
  /** Monetary amount object serialized by backend config models. */
  minTransferPayout?: MerchantWebhookMoneyAmount;
  /** Minimum allowed charge amounts by currency. */
  minimumChargeAmounts?: MerchantWebhookMoneyAmount[];
  /** Maximum allowed charge amounts by currency. */
  maximumChargeAmounts?: MerchantWebhookMoneyAmount[];
  /** Transfer schedule configuration inherited by the merchant. */
  transferSchedule?: MerchantWebhookTransferScheduleConfiguration;
  /** Merchant transaction notification settings. */
  userTransactionsConfiguration?: MerchantWebhookUserTransactionsConfiguration;
  /** Recurring token configuration inherited by the merchant. */
  recurringTokenConfiguration?: MerchantWebhookRecurringTokenConfiguration;
  /** Merchant-level fraud and refund safety settings. */
  securityConfiguration?: MerchantWebhookSecurityConfiguration;
  /** Checkout field collection settings. */
  checkoutConfiguration?: MerchantWebhookCheckoutConfiguration;
  /** Installment plan configuration. */
  installmentsConfiguration?: MerchantWebhookInstallmentPlanConfiguration;
  /** Subscription plan configuration. */
  subscriptionPlanConfiguration?: MerchantWebhookSubscriptionPlanConfiguration;
  /** Per-card-brand percent fee overrides. */
  cardBrandPercentFees?: MerchantWebhookCardBrandPercentFees;
  /** Subscription feature configuration. */
  subscriptionConfiguration?: MerchantWebhookSubscriptionConfiguration;
  /** Customer-management defaults. */
  customerManagementConfiguration?: MerchantWebhookCustomerManagementConfiguration;
  /** Whether statement descriptors can be provided by merchants. */
  descriptorProvidedConfiguration?: boolean | null;
  /** Card payment settings. */
  cardConfiguration?: MerchantWebhookCardConfiguration;
  /** QR scan payment settings. */
  qrScanConfiguration?: MerchantWebhookQrScanConfiguration;
  /** Convenience-store payment settings. */
  convenienceConfiguration?: MerchantWebhookConvenienceConfiguration;
  /** Paidy payment settings. */
  paidyConfiguration?: MerchantWebhookPaidyConfiguration;
  /** QR merchant payment settings. */
  qrMerchantConfiguration?: MerchantWebhookQrMerchantConfiguration;
  /** Online payment settings. */
  onlineConfiguration?: MerchantWebhookOnlineConfiguration;
  /** Bank transfer payment settings. */
  bankTransferConfiguration?: MerchantWebhookBankTransferConfiguration;
  /** Whether platform credentials are enabled. */
  platformCredentialsEnabled?: boolean | null;
  /** Whether tagged platform credentials are enabled. */
  taggedPlatformCredentialsEnabled?: boolean | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookConfigurationSchema: Schema<MerchantWebhookConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        percentFee: ['percent_fee', optional(nullable(number()))],
        flatFees: [
          'flat_fees',
          optional(array(merchantWebhookMoneyAmountSchema)),
        ],
        logoUrl: ['logo_url', optional(nullable(string()))],
        country: ['country', optional(nullable(string()))],
        language: ['language', optional(nullable(string()))],
        displayTimeZone: ['display_time_zone', optional(nullable(string()))],
        minTransferPayout: [
          'min_transfer_payout',
          optional(merchantWebhookMoneyAmountSchema),
        ],
        minimumChargeAmounts: [
          'minimum_charge_amounts',
          optional(array(merchantWebhookMoneyAmountSchema)),
        ],
        maximumChargeAmounts: [
          'maximum_charge_amounts',
          optional(array(merchantWebhookMoneyAmountSchema)),
        ],
        transferSchedule: [
          'transfer_schedule',
          optional(merchantWebhookTransferScheduleConfigurationSchema),
        ],
        userTransactionsConfiguration: [
          'user_transactions_configuration',
          optional(merchantWebhookUserTransactionsConfigurationSchema),
        ],
        recurringTokenConfiguration: [
          'recurring_token_configuration',
          optional(merchantWebhookRecurringTokenConfigurationSchema),
        ],
        securityConfiguration: [
          'security_configuration',
          optional(merchantWebhookSecurityConfigurationSchema),
        ],
        checkoutConfiguration: [
          'checkout_configuration',
          optional(merchantWebhookCheckoutConfigurationSchema),
        ],
        installmentsConfiguration: [
          'installments_configuration',
          optional(merchantWebhookInstallmentPlanConfigurationSchema),
        ],
        subscriptionPlanConfiguration: [
          'subscription_plan_configuration',
          optional(merchantWebhookSubscriptionPlanConfigurationSchema),
        ],
        cardBrandPercentFees: [
          'card_brand_percent_fees',
          optional(merchantWebhookCardBrandPercentFeesSchema),
        ],
        subscriptionConfiguration: [
          'subscription_configuration',
          optional(merchantWebhookSubscriptionConfigurationSchema),
        ],
        customerManagementConfiguration: [
          'customer_management_configuration',
          optional(merchantWebhookCustomerManagementConfigurationSchema),
        ],
        descriptorProvidedConfiguration: [
          'descriptor_provided_configuration',
          optional(nullable(boolean())),
        ],
        cardConfiguration: [
          'card_configuration',
          optional(merchantWebhookCardConfigurationSchema),
        ],
        qrScanConfiguration: [
          'qr_scan_configuration',
          optional(merchantWebhookQrScanConfigurationSchema),
        ],
        convenienceConfiguration: [
          'convenience_configuration',
          optional(merchantWebhookConvenienceConfigurationSchema),
        ],
        paidyConfiguration: [
          'paidy_configuration',
          optional(merchantWebhookPaidyConfigurationSchema),
        ],
        qrMerchantConfiguration: [
          'qr_merchant_configuration',
          optional(merchantWebhookQrMerchantConfigurationSchema),
        ],
        onlineConfiguration: [
          'online_configuration',
          optional(merchantWebhookOnlineConfigurationSchema),
        ],
        bankTransferConfiguration: [
          'bank_transfer_configuration',
          optional(merchantWebhookBankTransferConfigurationSchema),
        ],
        platformCredentialsEnabled: [
          'platform_credentials_enabled',
          optional(nullable(boolean())),
        ],
        taggedPlatformCredentialsEnabled: [
          'tagged_platform_credentials_enabled',
          optional(nullable(boolean())),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
