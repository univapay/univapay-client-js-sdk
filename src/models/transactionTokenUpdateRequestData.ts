/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  number,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  TransactionTokenUpdateRequestDataPhoneNumber,
  transactionTokenUpdateRequestDataPhoneNumberSchema,
} from './transactionTokenUpdateRequestDataPhoneNumber.js';

/** Transaction Token Update Request Data schema. */
export interface TransactionTokenUpdateRequestData {
  /** Update if RECURRING_USAGE_REQUIRES_CVV error occurs. */
  cvv?: string;
  /** Cardholder name. */
  cardholder?: string;
  /** Card number. */
  cardNumber?: string;
  /** Card expiration month. */
  expMonth?: number;
  /** Card expiration year. */
  expYear?: number;
  /** Primary street address line. */
  line1?: string;
  /** Secondary street address line. */
  line2?: string;
  /** State or prefecture. */
  state?: string;
  /** City or locality. */
  city?: string;
  /** Country code. */
  country?: string;
  /** Postal code. */
  zip?: string;
  /** Transaction Token Update Request Data Phone Number schema. */
  phoneNumber?: TransactionTokenUpdateRequestDataPhoneNumber;
  additionalProperties?: Record<string, unknown>;
}

export const transactionTokenUpdateRequestDataSchema: Schema<TransactionTokenUpdateRequestData> = lazy(
  () =>
    typedExpandoObject(
      {
        cvv: ['cvv', optional(string())],
        cardholder: ['cardholder', optional(string())],
        cardNumber: ['card_number', optional(string())],
        expMonth: ['exp_month', optional(number())],
        expYear: ['exp_year', optional(number())],
        line1: ['line1', optional(string())],
        line2: ['line2', optional(string())],
        state: ['state', optional(string())],
        city: ['city', optional(string())],
        country: ['country', optional(string())],
        zip: ['zip', optional(string())],
        phoneNumber: [
          'phone_number',
          optional(transactionTokenUpdateRequestDataPhoneNumberSchema),
        ],
      },
      'additionalProperties',
      optional(unknown())
    )
);
