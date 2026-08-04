/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Per-card velocity limit configuration. */
export interface MerchantWebhookLimitChargeByCardConfiguration {
  /** Maximum number of charges allowed in the time window. */
  quantityOfCharges?: number;
  /** ISO-8601 duration for the rolling window. */
  durationWindow?: string;
  additionalProperties?: Record<string, unknown>;
}

export const merchantWebhookLimitChargeByCardConfigurationSchema: Schema<MerchantWebhookLimitChargeByCardConfiguration> = typedExpandoObject(
  {
    quantityOfCharges: ['quantity_of_charges', optional(number())],
    durationWindow: ['duration_window', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
