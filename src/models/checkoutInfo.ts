/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CheckoutBankTransferConfiguration,
  checkoutBankTransferConfigurationSchema,
} from './checkoutBankTransferConfiguration.js';
import {
  CheckoutCardConfiguration,
  checkoutCardConfigurationSchema,
} from './checkoutCardConfiguration.js';
import {
  CheckoutConvenienceConfiguration,
  checkoutConvenienceConfigurationSchema,
} from './checkoutConvenienceConfiguration.js';
import {
  CheckoutEcConfiguration,
  checkoutEcConfigurationSchema,
} from './checkoutEcConfiguration.js';
import {
  CheckoutInstallmentsConfiguration,
  checkoutInstallmentsConfigurationSchema,
} from './checkoutInstallmentsConfiguration.js';
import { CheckoutMode, checkoutModeSchema } from './checkoutMode.js';
import {
  CheckoutOnlineConfiguration,
  checkoutOnlineConfigurationSchema,
} from './checkoutOnlineConfiguration.js';
import {
  CheckoutPaidyConfiguration,
  checkoutPaidyConfigurationSchema,
} from './checkoutPaidyConfiguration.js';
import {
  CheckoutQrScanConfiguration,
  checkoutQrScanConfigurationSchema,
} from './checkoutQrScanConfiguration.js';
import {
  CheckoutRecurringTokenPrivilege,
  checkoutRecurringTokenPrivilegeSchema,
} from './checkoutRecurringTokenPrivilege.js';
import {
  CheckoutSubscriptionConfiguration,
  checkoutSubscriptionConfigurationSchema,
} from './checkoutSubscriptionConfiguration.js';
import {
  CheckoutSubscriptionPlanConfiguration,
  checkoutSubscriptionPlanConfigurationSchema,
} from './checkoutSubscriptionPlanConfiguration.js';
import {
  CheckoutSupportedBrand,
  checkoutSupportedBrandSchema,
} from './checkoutSupportedBrand.js';
import { CheckoutTheme, checkoutThemeSchema } from './checkoutTheme.js';
import {
  RecurringCvvConfirmation,
  recurringCvvConfirmationSchema,
} from './recurringCvvConfirmation.js';

/** Merchant/store checkout configuration: enabled payment methods and their limits, installment/subscription plan settings, convenience-store and bank-transfer settings, widget theme, and per-brand feature support. Returned in full on every call — there is no partial-update or list variant. */
export interface CheckoutInfo {
  /** Store processing mode reflected in the checkout configuration: `live` and `test` reflect the credential used to authenticate, while `live_test` is reserved for privileged callers testing against live-mode data. */
  mode?: CheckoutMode;
  /** Level of recurring-charge privilege granted to transaction tokens created under this store: `none` disallows recurring use, `bounded` allows a recurring token to be charged once per period (the token's `usage_limit`), and `infinite` allows unlimited recurring charges. */
  recurringTokenPrivilege?: CheckoutRecurringTokenPrivilege;
  /** Store display name. */
  name?: string;
  /** Card payment settings applied to checkout. */
  cardConfiguration?: CheckoutCardConfiguration;
  /** Univapay-hosted subscription feature toggle. */
  subscriptionConfiguration?: CheckoutSubscriptionConfiguration;
  /** Installment plan configuration applied to checkout. */
  installmentsConfiguration?: CheckoutInstallmentsConfiguration;
  /** Univapay-side subscription plan configuration applied to checkout. */
  subscriptionPlanConfiguration?: CheckoutSubscriptionPlanConfiguration;
  /** EC checkout feature toggles for hosted email receipts and product line items. */
  checkoutConfiguration?: CheckoutEcConfiguration;
  /** QR-scan (CPM) payment settings applied to checkout. */
  qrScanConfiguration?: CheckoutQrScanConfiguration;
  /** Convenience-store (konbini) payment settings applied to checkout. */
  convenienceConfiguration?: CheckoutConvenienceConfiguration;
  /** Paidy payment feature toggle. */
  paidyConfiguration?: CheckoutPaidyConfiguration;
  /** Public key used to initialize the Paidy widget. `null` when Paidy is not configured for this store. */
  paidyPublicKey?: string | null;
  /** URL of the store's checkout logo image. `null` when no logo is configured. Note: this response field is `logo_image`, but the corresponding store-configuration update field is `logo_url` — the two names do not round-trip automatically. */
  logoImage?: string | null;
  /** Widget theme applied to checkout. */
  theme?: CheckoutTheme;
  /** CVV re-confirmation policy applied to recurring card charges (subscriptions and tokens with recurring privilege). */
  recurringCardChargeCvvConfirmation?: RecurringCvvConfirmation;
  /** Online redirect/wallet payment feature toggle. */
  onlineConfiguration?: CheckoutOnlineConfiguration;
  /** Bank transfer (振込) payment settings applied to checkout. */
  bankTransferConfiguration?: CheckoutBankTransferConfiguration;
  /** Feature support and capability flags for every payment-type / brand combination the store can accept. */
  supportedBrands?: CheckoutSupportedBrand[];
  additionalProperties?: Record<string, unknown>;
}

export const checkoutInfoSchema: Schema<CheckoutInfo> = lazy(() =>
  typedExpandoObject(
    {
      mode: ['mode', optional(checkoutModeSchema)],
      recurringTokenPrivilege: [
        'recurring_token_privilege',
        optional(checkoutRecurringTokenPrivilegeSchema),
      ],
      name: ['name', optional(string())],
      cardConfiguration: [
        'card_configuration',
        optional(checkoutCardConfigurationSchema),
      ],
      subscriptionConfiguration: [
        'subscription_configuration',
        optional(checkoutSubscriptionConfigurationSchema),
      ],
      installmentsConfiguration: [
        'installments_configuration',
        optional(checkoutInstallmentsConfigurationSchema),
      ],
      subscriptionPlanConfiguration: [
        'subscription_plan_configuration',
        optional(checkoutSubscriptionPlanConfigurationSchema),
      ],
      checkoutConfiguration: [
        'checkout_configuration',
        optional(checkoutEcConfigurationSchema),
      ],
      qrScanConfiguration: [
        'qr_scan_configuration',
        optional(checkoutQrScanConfigurationSchema),
      ],
      convenienceConfiguration: [
        'convenience_configuration',
        optional(checkoutConvenienceConfigurationSchema),
      ],
      paidyConfiguration: [
        'paidy_configuration',
        optional(checkoutPaidyConfigurationSchema),
      ],
      paidyPublicKey: ['paidy_public_key', optional(nullable(string()))],
      logoImage: ['logo_image', optional(nullable(string()))],
      theme: ['theme', optional(checkoutThemeSchema)],
      recurringCardChargeCvvConfirmation: [
        'recurring_card_charge_cvv_confirmation',
        optional(recurringCvvConfirmationSchema),
      ],
      onlineConfiguration: [
        'online_configuration',
        optional(checkoutOnlineConfigurationSchema),
      ],
      bankTransferConfiguration: [
        'bank_transfer_configuration',
        optional(checkoutBankTransferConfigurationSchema),
      ],
      supportedBrands: [
        'supported_brands',
        optional(array(checkoutSupportedBrandSchema)),
      ],
    },
    'additionalProperties',
    optional(unknown())
  )
);
