/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CustomsDeclarationWebhookDeclaration,
  customsDeclarationWebhookDeclarationSchema,
} from './customsDeclarationWebhookDeclaration.js';
import {
  CustomsDeclarationWebhookError,
  customsDeclarationWebhookErrorSchema,
} from './customsDeclarationWebhookError.js';
import {
  CustomsDeclarationWebhookResult,
  customsDeclarationWebhookResultSchema,
} from './customsDeclarationWebhookResult.js';
import {
  CustomsDeclarationWebhookStatus,
  customsDeclarationWebhookStatusSchema,
} from './customsDeclarationWebhookStatus.js';

/** Customs declaration payload delivered in `customs_declaration_finished` webhooks. Platform-level deliveries may include `platform_id` and `updated_on`. */
export interface CustomsDeclarationWebhookData {
  /** Customs declaration identifier. */
  id?: string;
  /** Charge identifier associated with the declaration. */
  chargeId?: string;
  /** Merchant identifier. */
  merchantId?: string;
  /** Store identifier. */
  storeId?: string;
  /** Platform identifier, included on platform-level deliveries. */
  platformId?: string | null;
  /** Processing mode. */
  mode?: string;
  /** Gateway that processed the declaration. */
  gateway?: string;
  /** WeChat customs declaration payload returned by the backend formatter. */
  declaration?: CustomsDeclarationWebhookDeclaration;
  /** Result payload returned by the customs declaration formatter. */
  declarationResult?: CustomsDeclarationWebhookResult | null;
  /** Customs declaration status returned by the backend. */
  status?: CustomsDeclarationWebhookStatus;
  /** Error payload returned when customs declaration processing fails. */
  error?: CustomsDeclarationWebhookError | null;
  /** Timestamp when the declaration was created. */
  createdOn?: string;
  /** Timestamp when the declaration was last updated, included on platform-level deliveries. */
  updatedOn?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookDataSchema: Schema<CustomsDeclarationWebhookData> = lazy(
  () =>
    typedExpandoObject(
      {
        id: ['id', optional(string())],
        chargeId: ['charge_id', optional(string())],
        merchantId: ['merchant_id', optional(string())],
        storeId: ['store_id', optional(string())],
        platformId: ['platform_id', optional(nullable(string()))],
        mode: ['mode', optional(string())],
        gateway: ['gateway', optional(string())],
        declaration: [
          'declaration',
          optional(customsDeclarationWebhookDeclarationSchema),
        ],
        declarationResult: [
          'declaration_result',
          optional(nullable(customsDeclarationWebhookResultSchema)),
        ],
        status: ['status', optional(customsDeclarationWebhookStatusSchema)],
        error: [
          'error',
          optional(nullable(customsDeclarationWebhookErrorSchema)),
        ],
        createdOn: ['created_on', optional(string())],
        updatedOn: ['updated_on', optional(nullable(string()))],
      },
      'additionalProperties',
      optional(unknown())
    )
);
