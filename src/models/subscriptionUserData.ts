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

/** Customer-facing payment method summary data. */
export interface SubscriptionUserData {
  /** Type of the resource. */
  type?: string;
  /** Cardholder name value. */
  cardholderName?: string | null;
  /** Customer email address. */
  email?: string | null;
  /** Brand or network name. */
  brand?: string | null;
  /** Gateway identifier. */
  gateway?: string | null;
  /** Service provider identifier. */
  serviceProvider?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const subscriptionUserDataSchema: Schema<SubscriptionUserData> = typedExpandoObject(
  {
    type: ['type', optional(string())],
    cardholderName: ['cardholder_name', optional(nullable(string()))],
    email: ['email', optional(nullable(string()))],
    brand: ['brand', optional(nullable(string()))],
    gateway: ['gateway', optional(nullable(string()))],
    serviceProvider: ['service_provider', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
