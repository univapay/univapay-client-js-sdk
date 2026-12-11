/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for WebhookActiveFilter
 */
export enum WebhookActiveFilter {
  Active = 'active',
  Inactive = 'inactive',
  All = 'all',
}

/**
 * Schema for WebhookActiveFilter
 */
export const webhookActiveFilterSchema: Schema<WebhookActiveFilter> = stringEnum(
  WebhookActiveFilter
);
