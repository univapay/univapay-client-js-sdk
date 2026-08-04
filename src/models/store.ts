/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  MerchantWebhookConfiguration,
  merchantWebhookConfigurationSchema,
} from './merchantWebhookConfiguration.js';

/** Store resource returned by the backend `FullStore` formatter. It combines core store identity with the resolved configuration snapshot used for runtime policy evaluation. */
export interface Store {
  /** Store identifier. */
  id?: string;
  /** Store display name. */
  name?: string;
  /** Timestamp when the store was created. */
  createdOn?: string;
  /** Store-scoped configuration snapshot serialized by gyron-payments-api. It uses the same flattened serializer as merchant configuration, but omits `transfer_schedule`. */
  configuration?: MerchantWebhookConfiguration;
  additionalProperties?: Record<string, unknown>;
}

export const storeSchema: Schema<Store> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      name: ['name', optional(string())],
      createdOn: ['created_on', optional(string())],
      configuration: [
        'configuration',
        optional(merchantWebhookConfigurationSchema),
      ],
    },
    'additionalProperties',
    optional(unknown())
  )
);
