/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionStatus
 */
export enum SubscriptionStatus {
  Unverified = 'unverified',
  Unconfirmed = 'unconfirmed',
  Canceled = 'canceled',
  Unpaid = 'unpaid',
  Current = 'current',
  Suspended = 'suspended',
  Completed = 'completed',
}

/**
 * Schema for SubscriptionStatus
 */
export const subscriptionStatusSchema: Schema<SubscriptionStatus> = stringEnum(
  SubscriptionStatus
);
