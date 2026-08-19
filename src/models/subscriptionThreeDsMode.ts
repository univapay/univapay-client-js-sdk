/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for SubscriptionThreeDsMode
 */
export enum SubscriptionThreeDsMode {
  Normal = 'normal',
  Require = 'require',
  Force = 'force',
  Skip = 'skip',
  IfAvailable = 'if_available',
  Provided = 'provided',
}

/**
 * Schema for SubscriptionThreeDsMode
 */
export const subscriptionThreeDsModeSchema: Schema<SubscriptionThreeDsMode> = stringEnum(
  SubscriptionThreeDsMode
);
