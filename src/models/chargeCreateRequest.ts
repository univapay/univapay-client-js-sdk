/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  ChargeCreateRequestClientMetadata,
  chargeCreateRequestClientMetadataSchema,
} from './chargeCreateRequestClientMetadata.js';
import {
  ChargeCreateRequestRedirect,
  chargeCreateRequestRedirectSchema,
} from './chargeCreateRequestRedirect.js';
import {
  ChargeCreateRequestThreeDs,
  chargeCreateRequestThreeDsSchema,
} from './chargeCreateRequestThreeDs.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';

/** Request payload for creating a charge. */
export interface ChargeCreateRequest {
  /** Transaction token identifier. */
  transactionTokenId: string;
  /** The charge amount. */
  amount: number;
  /** ISO-4217 currency code. */
  currency: string;
  /** If false, creates an Authorization only (Hold). */
  capture?: boolean;
  /** Auto-capture date for cards, or payment deadline for Konbini/Bank. Note: Time specification is ignored for 7-Eleven, Seicomart, and PayEasy. */
  captureAt?: string;
  /** Unique transaction ID for the merchant.  Required/used by specific brands like we_chat, we_chat_mpm, and we_chat_online. */
  merchantTransactionId?: string;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Charge Create Request Client Metadata schema. */
  clientMetadata?: ChargeCreateRequestClientMetadata;
  /** Charge Create Request Redirect schema. */
  redirect?: ChargeCreateRequestRedirect;
  /** Charge Create Request Three Ds schema. Either supply `mode` (and optionally `redirect_endpoint`) to have Univapay run 3DS, or supply all six external-MPI fields (`authentication_value` through `transaction_status`) when 3DS authentication was already completed outside of Univapay — in that case `mode` is set to `provided` automatically and must not be sent. */
  threeDs?: ChargeCreateRequestThreeDs;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCreateRequestSchema: Schema<ChargeCreateRequest> = lazy(() =>
  typedExpandoObject(
    {
      transactionTokenId: ['transaction_token_id', string()],
      amount: ['amount', number()],
      currency: ['currency', string()],
      capture: ['capture', optional(boolean())],
      captureAt: ['capture_at', optional(string())],
      merchantTransactionId: ['merchant_transaction_id', optional(string())],
      metadata: ['metadata', optional(genericMetadataSchema)],
      clientMetadata: [
        'client_metadata',
        optional(chargeCreateRequestClientMetadataSchema),
      ],
      redirect: ['redirect', optional(chargeCreateRequestRedirectSchema)],
      threeDs: ['three_ds', optional(chargeCreateRequestThreeDsSchema)],
    },
    'additionalProperties',
    optional(unknown())
  )
);
