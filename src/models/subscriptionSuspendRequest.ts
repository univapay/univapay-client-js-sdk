/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  SuspendScheduleSettings,
  suspendScheduleSettingsSchema,
} from './suspendScheduleSettings.js';

/** Request body for suspending a subscription. The `schedule_settings.termination_mode`  field controls when the suspension takes effect. */
export interface SubscriptionSuspendRequest {
  /** Schedule-related settings. */
  scheduleSettings?: SuspendScheduleSettings;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionSuspendRequestSchema: Schema<SubscriptionSuspendRequest> = lazy(
  () =>
    typedExpandoObject(
      {
        scheduleSettings: [
          'schedule_settings',
          optional(suspendScheduleSettingsSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
