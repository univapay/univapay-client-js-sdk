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

/** WeChat customs declaration payload returned by the backend formatter. */
export interface CustomsDeclarationWebhookDeclaration {
  /** WeChat customs authority code. */
  customs?: string;
  /** Merchant customs registration number. */
  merchantCustomsNo?: string;
  /** Customer certificate or passport identifier. */
  certificateId?: string;
  /** Customer name as provided to customs. */
  certificateName?: string;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationWebhookDeclarationSchema: Schema<CustomsDeclarationWebhookDeclaration> = typedExpandoObject(
  {
    customs: ['customs', optional(string())],
    merchantCustomsNo: ['merchant_customs_no', optional(string())],
    certificateId: ['certificate_id', optional(string())],
    certificateName: ['certificate_name', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
