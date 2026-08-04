/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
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
  MerchantWebhookConfiguration,
  merchantWebhookConfigurationSchema,
} from './merchantWebhookConfiguration.js';

/** Merchant resource returned by the backend `FullMerchantWithGroupRoles` formatter for merchant-authenticated callers. */
export interface Merchant {
  /** Merchant identifier. */
  id?: string;
  /** Verification data identifier associated with the merchant. */
  verificationDataId?: string | null;
  /** Merchant display name. */
  name?: string;
  /** Primary merchant email address. */
  email?: string;
  /** Merchant notification email address. */
  notificationEmail?: string | null;
  /** Merchant finance notification email address. */
  financeNotificationEmail?: string | null;
  /** Whether the merchant has completed verification. */
  verified?: boolean;
  /** Merchant configuration snapshot serialized by gyron-payments-api. */
  configuration?: MerchantWebhookConfiguration;
  /** Timestamp when the merchant was created. */
  createdOn?: string;
  additionalProperties?: Record<string, unknown>;
}

export const merchantSchema: Schema<Merchant> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      verificationDataId: [
        'verification_data_id',
        optional(nullable(string())),
      ],
      name: ['name', optional(string())],
      email: ['email', optional(string())],
      notificationEmail: ['notification_email', optional(nullable(string()))],
      financeNotificationEmail: [
        'finance_notification_email',
        optional(nullable(string())),
      ],
      verified: ['verified', optional(boolean())],
      configuration: [
        'configuration',
        optional(merchantWebhookConfigurationSchema),
      ],
      createdOn: ['created_on', optional(string())],
    },
    'additionalProperties',
    optional(unknown())
  )
);
