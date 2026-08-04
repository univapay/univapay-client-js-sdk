/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { optional, Schema, typedExpandoObject, unknown } from '../schema.js';
import {
  SubscriptionTerminationMode,
  subscriptionTerminationModeSchema,
} from './subscriptionTerminationMode.js';

/** Schedule-related settings. */
export interface SuspendScheduleSettings {
  /** Subscription Termination Mode schema. */
  terminationMode?: SubscriptionTerminationMode;
  additionalProperties?: Record<string, unknown>;
}

export const suspendScheduleSettingsSchema: Schema<SuspendScheduleSettings> = typedExpandoObject(
  {
    terminationMode: [
      'termination_mode',
      optional(subscriptionTerminationModeSchema),
    ],
  },
  'additionalProperties',
  optional(unknown())
);
