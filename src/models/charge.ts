/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  boolean,
  lazy,
  nullable,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { ChargeMode, chargeModeSchema } from './chargeMode.js';
import { ChargeRedirect, chargeRedirectSchema } from './chargeRedirect.js';
import { ChargeStatus, chargeStatusSchema } from './chargeStatus.js';
import { ChargeThreeDs, chargeThreeDsSchema } from './chargeThreeDs.js';
import {
  ChargeTransactionTokenType,
  chargeTransactionTokenTypeSchema,
} from './chargeTransactionTokenType.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';
import { PaymentError, paymentErrorSchema } from './paymentError.js';

/** Charge resource returned by the payments API. */
export interface Charge {
  /** Unique identifier. */
  id?: string;
  /** Store identifier. */
  storeId?: string;
  /** Transaction token identifier. */
  transactionTokenId?: string;
  /** Charge Transaction Token Type schema. */
  transactionTokenType?: ChargeTransactionTokenType;
  /** Subscription identifier. */
  subscriptionId?: string | null;
  /** Merchant-defined transaction identifier. */
  merchantTransactionId?: string | null;
  /** Requested amount in the smallest currency unit. */
  requestedAmount?: number;
  /** Requested ISO-4217 currency code. */
  requestedCurrency?: string;
  /** Requested amount formatted for display. */
  requestedAmountFormatted?: number;
  /** Charged amount in the smallest currency unit. */
  chargedAmount?: number | null;
  /** Charged ISO-4217 currency code. */
  chargedCurrency?: string | null;
  /** Charged amount formatted for display. */
  chargedAmountFormatted?: number | null;
  /** Fee amount in the smallest currency unit. */
  feeAmount?: number | null;
  /** Fee ISO-4217 currency code. */
  feeCurrency?: string | null;
  /** Fee amount formatted for display. */
  feeAmountFormatted?: number | null;
  /** Whether only direct currency processing is allowed. */
  onlyDirectCurrency?: boolean;
  /** Timestamp when capture should occur. */
  captureAt?: string | null;
  /** Billing descriptor. */
  descriptor?: string | null;
  /** Billing descriptor phone number. */
  descriptorPhoneNumber?: string | null;
  /** Charge Status schema. */
  status?: ChargeStatus;
  /** Payment error details, or null if successful. */
  error?: PaymentError | null;
  /** A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`. */
  metadata?: GenericMetadata;
  /** Charge Mode schema. */
  mode?: ChargeMode;
  /** Timestamp when the resource was created. */
  createdOn?: string;
  /** Merchant display name. */
  merchantName?: string;
  /** Store display name. */
  storeName?: string;
  /** Charge Redirect schema. */
  redirect?: ChargeRedirect;
  /** Charge Three Ds schema. */
  threeDs?: ChargeThreeDs;
  additionalProperties?: Record<string, unknown>;
}

export const chargeSchema: Schema<Charge> = lazy(() =>
  typedExpandoObject(
    {
      id: ['id', optional(string())],
      storeId: ['store_id', optional(string())],
      transactionTokenId: ['transaction_token_id', optional(string())],
      transactionTokenType: [
        'transaction_token_type',
        optional(chargeTransactionTokenTypeSchema),
      ],
      subscriptionId: ['subscription_id', optional(nullable(string()))],
      merchantTransactionId: [
        'merchant_transaction_id',
        optional(nullable(string())),
      ],
      requestedAmount: ['requested_amount', optional(number())],
      requestedCurrency: ['requested_currency', optional(string())],
      requestedAmountFormatted: [
        'requested_amount_formatted',
        optional(number()),
      ],
      chargedAmount: ['charged_amount', optional(nullable(number()))],
      chargedCurrency: ['charged_currency', optional(nullable(string()))],
      chargedAmountFormatted: [
        'charged_amount_formatted',
        optional(nullable(number())),
      ],
      feeAmount: ['fee_amount', optional(nullable(number()))],
      feeCurrency: ['fee_currency', optional(nullable(string()))],
      feeAmountFormatted: [
        'fee_amount_formatted',
        optional(nullable(number())),
      ],
      onlyDirectCurrency: ['only_direct_currency', optional(boolean())],
      captureAt: ['capture_at', optional(nullable(string()))],
      descriptor: ['descriptor', optional(nullable(string()))],
      descriptorPhoneNumber: [
        'descriptor_phone_number',
        optional(nullable(string())),
      ],
      status: ['status', optional(chargeStatusSchema)],
      error: ['error', optional(nullable(paymentErrorSchema))],
      metadata: ['metadata', optional(genericMetadataSchema)],
      mode: ['mode', optional(chargeModeSchema)],
      createdOn: ['created_on', optional(string())],
      merchantName: ['merchant_name', optional(string())],
      storeName: ['store_name', optional(string())],
      redirect: ['redirect', optional(chargeRedirectSchema)],
      threeDs: ['three_ds', optional(chargeThreeDsSchema)],
    },
    'additionalProperties',
    optional(unknown())
  )
);
