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

/** Schedule settings applied to a subscription. */
export interface SubscriptionScheduleSettings {
  /** Date when the recurring schedule starts (YYYY-MM-DD). */
  startOn?: string;
  /** IANA Timezone ID. */
  zoneId?: string;
  /** If true, subsequent charges will always occur on the last day of the month. */
  preserveEndOfMonth?: boolean;
  /** ISO-8601 Duration for retry interval if payment fails (e.g., P5D). */
  retryInterval?: string;
  /** Subscription Termination Mode schema. */
  terminationMode?: SubscriptionTerminationMode;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionScheduleSettingsSchema: Schema<SubscriptionScheduleSettings> = typedExpandoObject(
  {
    startOn: ['start_on', optional(string())],
    zoneId: ['zone_id', optional(string())],
    preserveEndOfMonth: ['preserve_end_of_month', optional(boolean())],
    retryInterval: ['retry_interval', optional(string())],
    terminationMode: [
      'termination_mode',
      optional(subscriptionTerminationModeSchema),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
