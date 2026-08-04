/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  lazy,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CustomsDeclarationWebhookOtherError,
  customsDeclarationWebhookOtherErrorSchema,
} from './customsDeclarationWebhookOtherError.js';

/** Error payload returned when customs declaration processing fails. */
export interface CustomsDeclarationWebhookError {
  /** Backend customs declaration error code. */
  code?: number;
  /** Human-readable backend error name. */
  message?: string;
  /** Optional backend-provided detail string. */
  details?: string | null;
  /** Additional nested error records returned by the backend. */
  others?: CustomsDeclarationWebhookOtherError[] | null;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookErrorSchema: Schema<CustomsDeclarationWebhookError> = lazy(
  () =>
    typedExpandoObject(
      {
        code: ['code', optional(number())],
        message: ['message', optional(string())],
        details: ['details', optional(nullable(string()))],
        others: [
          'others',
          optional(nullable(array(customsDeclarationWebhookOtherErrorSchema))),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
