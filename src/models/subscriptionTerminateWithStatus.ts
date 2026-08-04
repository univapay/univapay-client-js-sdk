/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionTerminateWithStatus
 */
export enum SubscriptionTerminateWithStatus {
  Suspended = 'suspended',
  Canceled = 'canceled',
}

/**
 * Schema for SubscriptionTerminateWithStatus
 */
export const subscriptionTerminateWithStatusSchema: Schema<SubscriptionTerminateWithStatus> = stringEnum(
  SubscriptionTerminateWithStatus
);
