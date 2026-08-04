/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Customer-management defaults. */
export interface MerchantWebhookCustomerManagementConfiguration {
  /** Enables customer-management features. */
  enabled?: boolean | null;
  /** Roles applied to newly created customers. */
  defaultRoles?: string[] | null;
  /** Default processing mode assigned to new customer records. */
  defaultMode?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookCustomerManagementConfigurationSchema: Schema<MerchantWebhookCustomerManagementConfiguration> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    defaultRoles: ['default_roles', optional(nullable(array(string())))],
    defaultMode: ['default_mode', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
