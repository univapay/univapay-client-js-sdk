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
  TokenCreatePaidyDataShippingAddress,
  tokenCreatePaidyDataShippingAddressSchema,
} from './tokenCreatePaidyDataShippingAddress.js';

/** Token Create Paidy Data schema. */
export interface TokenCreatePaidyData {
  /** One-time token issued by the Paidy SDK/widget on the client side. */
  paidyToken: string;
  /** Shipping address for a Paidy token. `zip` is required; the server additionally requires at least one of `line1`, `line2`, `city`, or `state` to be present (not enforceable at the schema level). */
  shippingAddress: TokenCreatePaidyDataShippingAddress;
  /** Consumer phone number in Japanese format (e.g., '08012341234'). */
  phoneNumber?: string;
  additionalProperties?: Record<string, unknown>;
}

export const tokenCreatePaidyDataSchema: Schema<TokenCreatePaidyData> = lazy(
  () =>
    typedExpandoObject(
      {
        paidyToken: ['paidy_token', string()],
        shippingAddress: [
          'shipping_address',
          tokenCreatePaidyDataShippingAddressSchema,
        ],
        phoneNumber: ['phone_number', optional(string())],
      },
      'additionalProperties',
      optional(unknown())
    )
);
