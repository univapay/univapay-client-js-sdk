/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  ExpirationTimeShift,
  expirationTimeShiftSchema,
} from './expirationTimeShift.js';

/** Convenience-store (konbini) payment settings applied to checkout. */
export interface CheckoutConvenienceConfiguration {
  /** Whether convenience-store payments are enabled. */
  enabled?: boolean;
  /** ISO-8601 duration before a convenience-store payment expires. */
  expiration?: string;
  /** Time-of-day override applied when calculating expirations, shared by convenience-store and bank-transfer configuration. */
  expirationTimeShift?: ExpirationTimeShift;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutConvenienceConfigurationSchema: Schema<CheckoutConvenienceConfiguration> = lazy(
  () =>
    typedExpandoObject(
      {
        enabled: ['enabled', optional(boolean())],
        expiration: ['expiration', optional(string())],
        expirationTimeShift: [
          'expiration_time_shift',
          optional(expirationTimeShiftSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
