/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionTerminationMode
 */
export enum SubscriptionTerminationMode {
  Immediate = 'immediate',
  OnNextPayment = 'on_next_payment',
}

/**
 * Schema for SubscriptionTerminationMode
 */
export const subscriptionTerminationModeSchema: Schema<SubscriptionTerminationMode> = stringEnum(
  SubscriptionTerminationMode
);
