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
  IssuerTokenCallMethod,
  issuerTokenCallMethodSchema,
} from './issuerTokenCallMethod.js';
import {
  IssuerTokenPayload,
  issuerTokenPayloadSchema,
} from './issuerTokenPayload.js';
import {
  IssuerTokenPaymentType,
  issuerTokenPaymentTypeSchema,
} from './issuerTokenPaymentType.js';

/** Issuer token or bank transfer instruction payload. */
export interface IssuerToken {
  /** The type of payment method for the charge. */
  paymentType: IssuerTokenPaymentType;
  /** (Online) The token or payment URL provided by the payment provider for the consumer to execute. */
  issuerToken?: string | null;
  /** (Online) How the client should execute the token.  - `sdk` / `app`: Direct use in native app environments/SDKs. - `web`: Direct use in special extended browser environments. - `http_get` / `http_post`: Execute directly in a new browser window or iframe. */
  callMethod?: IssuerTokenCallMethod | null;
  /** Key-value pairs required to complete the payment action, or null if not applicable. Used when `call_method` is `http_post`. When present, this JSON must be converted by the client to match the expected `content_type` (e.g., transformed into an `application/x-www-form-urlencoded` string) before sending the POST request. */
  payload?: IssuerTokenPayload | null;
  /** (Bank Transfer) Unique ID of the bank account issued by the connected system. */
  accountId?: string | null;
  /** (Bank Transfer) Branch code. */
  branchCode?: string | null;
  /** (Bank Transfer) Branch name. */
  branchName?: string | null;
  /** (Bank Transfer) Account holder name. */
  accountHolderName?: string | null;
  /** (Bank Transfer) Account number. */
  accountNumber?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const issuerTokenSchema: Schema<IssuerToken> = lazy(() =>
  typedExpandoObject(
    {
      paymentType: ['payment_type', issuerTokenPaymentTypeSchema],
      issuerToken: ['issuer_token', optional(nullable(string()))],
      callMethod: [
        'call_method',
        optional(nullable(issuerTokenCallMethodSchema)),
      ],
      payload: ['payload', optional(nullable(issuerTokenPayloadSchema))],
      accountId: ['account_id', optional(nullable(string()))],
      branchCode: ['branch_code', optional(nullable(string()))],
      branchName: ['branch_name', optional(nullable(string()))],
      accountHolderName: ['account_holder_name', optional(nullable(string()))],
      accountNumber: ['account_number', optional(nullable(string()))],
    },
    'additionalProperties',
    optional(unknown())
  )
);
