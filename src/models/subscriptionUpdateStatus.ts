/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionUpdateStatus
 */
export enum SubscriptionUpdateStatus {
  Suspended = 'suspended',
  Unpaid = 'unpaid',
}

/**
 * Schema for SubscriptionUpdateStatus
 */
export const subscriptionUpdateStatusSchema: Schema<SubscriptionUpdateStatus> = stringEnum(
  SubscriptionUpdateStatus
);
