/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  SubscriptionThreeDsMode,
  subscriptionThreeDsModeSchema,
} from './subscriptionThreeDsMode.js';

/** 3-D Secure configuration and redirect details applied to the subscription's payments. */
export interface SubscriptionThreeDs {
  /** 3-D Secure authentication mode applied to the subscription's payments. `if_available` enforces 3DS only if credentials are available for the recurring token and it has not already completed 3DS. `provided` indicates externally supplied MPI authentication data was used. */
  mode?: SubscriptionThreeDsMode | null;
  /** URL the customer is redirected to for 3-D Secure authentication. */
  redirectEndpoint?: string | null;
  /** Identifier of the 3-D Secure redirect. */
  redirectId?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionThreeDsSchema: Schema<SubscriptionThreeDs> = typedExpandoObject(
  {
    mode: ['mode', optional(nullable(subscriptionThreeDsModeSchema))],
    redirectEndpoint: ['redirect_endpoint', optional(nullable(string()))],
    redirectId: ['redirect_id', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
