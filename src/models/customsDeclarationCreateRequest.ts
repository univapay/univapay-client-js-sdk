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

/** Request body for creating a customs declaration. Backend currently accepts this shape only for WeChat Online and WeChat MPM charges. */
export interface CustomsDeclarationCreateRequest {
  /** WeChat customs authority code used for the declaration. */
  customs: string;
  /** Merchant customs registration number. */
  merchantCustomsNo: string;
  /** Customer certificate or passport identifier used by customs. */
  certificateId: string;
  /** Customer name exactly as shown on the certificate. */
  certificateName: string;
  additionalProperties?: Record<string, unknown>;
}

export const customsDeclarationCreateRequestSchema: Schema<CustomsDeclarationCreateRequest> = typedExpandoObject(
  {
    customs: ['customs', string()],
    merchantCustomsNo: ['merchant_customs_no', string()],
    certificateId: ['certificate_id', string()],
    certificateName: ['certificate_name', string()],
  },
  'additionalProperties',
  optional(unknown())
);
