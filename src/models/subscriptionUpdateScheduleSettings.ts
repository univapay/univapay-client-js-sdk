/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  SubscriptionTerminationMode,
  subscriptionTerminationModeSchema,
} from './subscriptionTerminationMode.js';

/** Schedule settings that can be updated on a subscription. */
export interface SubscriptionUpdateScheduleSettings {
  /** Subscription Termination Mode schema. */
  terminationMode?: SubscriptionTerminationMode;
  /** Subscription start date (YYYY-MM-DD). Used to change the first actual charge date for subscriptions that initially only registered a payment method. Must be in the future; only available before the subscription has more than one paid payment. */
  startOn?: string;
  /** If true, subsequent charges will always occur on the last day of the month. */
  preserveEndOfMonth?: boolean;
  /** ISO-8601 Duration for retry interval if payment fails  (e.g., P3D for 3 days, PT48H for 48 hours). */
  retryInterval?: string;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionUpdateScheduleSettingsSchema: Schema<SubscriptionUpdateScheduleSettings> = typedExpandoObject(
  {
    terminationMode: [
      'termination_mode',
      optional(subscriptionTerminationModeSchema),
    ],
    startOn: ['start_on', optional(string())],
    preserveEndOfMonth: ['preserve_end_of_month', optional(boolean())],
    retryInterval: ['retry_interval', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
