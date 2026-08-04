/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Request body for updating a customs declaration. Backend patch handling keeps the original `customs`, `certificate_id`, and `certificate_name` values and only accepts a new `merchant_customs_no`. */
export interface CustomsDeclarationPatchRequest {
  /** Updated merchant customs registration number. */
  merchantCustomsNo: string;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationPatchRequestSchema: Schema<CustomsDeclarationPatchRequest> = typedExpandoObject(
  { merchantCustomsNo: ['merchant_customs_no', string()] },
  'additionalProperties',
  optional(unknown())
);
