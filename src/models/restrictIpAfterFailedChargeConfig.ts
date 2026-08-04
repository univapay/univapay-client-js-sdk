/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** IP restriction policy applied after repeated failed charges. */
export interface RestrictIpAfterFailedChargeConfig {
  /** Enables temporary IP restrictions after repeated failures. */
  enabled?: boolean | null;
  /** Number of failed charges allowed before restriction starts. */
  count?: number | null;
  /** ISO-8601 duration that the IP restriction remains active. */
  cooldown?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const restrictIpAfterFailedChargeConfigSchema: Schema<RestrictIpAfterFailedChargeConfig> = typedExpandoObject(
  {
    enabled: ['enabled', optional(nullable(boolean()))],
    count: ['count', optional(nullable(number()))],
    cooldown: ['cooldown', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
