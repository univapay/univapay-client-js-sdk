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
  TokenResponsePaidyDataShippingAddress,
  tokenResponsePaidyDataShippingAddressSchema,
} from './tokenResponsePaidyDataShippingAddress.js';

/** Token Response Paidy Data schema. */
export interface TokenResponsePaidyData {
  /** One-time token issued by the Paidy SDK/widget on the client side. */
  paidyToken: string;
  /** Consumer phone number in Japanese format. */
  phoneNumber?: string | null;
  /** Shipping address returned for a Paidy token. */
  shippingAddress?: TokenResponsePaidyDataShippingAddress;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponsePaidyDataSchema: Schema<TokenResponsePaidyData> = lazy(
  () =>
    typedExpandoObject(
      {
        paidyToken: ['paidy_token', string()],
        phoneNumber: ['phone_number', optional(nullable(string()))],
        shippingAddress: [
          'shipping_address',
          optional(tokenResponsePaidyDataShippingAddressSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
