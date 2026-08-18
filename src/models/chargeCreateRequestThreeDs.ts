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
import {
  ChargeCreateRequestThreeDsMode,
  chargeCreateRequestThreeDsModeSchema,
} from './chargeCreateRequestThreeDsMode.js';

/** Charge Create Request Three Ds schema. Either supply `mode` (and optionally `redirect_endpoint`) to have Univapay run 3DS, or supply all six external-MPI fields (`authentication_value` through `transaction_status`) when 3DS authentication was already completed outside of Univapay — in that case `mode` is set to `provided` automatically and must not be sent. */
export interface ChargeCreateRequestThreeDs {
  /** URL to redirect the customer to after 3DS authentication. */
  redirectEndpoint?: string;
  /** 3D-Secure authentication type. App Token Secret is required to use 'skip'. `if_available` enforces 3DS only if credentials are available for the recurring token and it has not already completed 3DS. `provided` is set automatically by the server when external MPI authentication data (`authentication_value`, `eci`, etc.) is submitted on the request and cannot be set manually. When omitted, the store's default 3DS policy applies — do not assume 'normal'. */
  mode?: ChargeCreateRequestThreeDsMode;
  /** External MPI: the cardholder authentication value (CAVV/AAV) returned by the 3-D Secure directory server. Submit together with `eci`, `ds_transaction_id`, `server_transaction_id`, `message_version`, and `transaction_status` to provide externally completed 3DS authentication data — either all six fields must be present, or none of them. */
  authenticationValue?: string;
  /** External MPI: the two-digit Electronic Commerce Indicator returned by the directory server. Submit together with the other external MPI fields. */
  eci?: string;
  /** External MPI: the directory server transaction ID. Submit together with the other external MPI fields. */
  dsTransactionId?: string;
  /** External MPI: the 3DS server transaction ID. Submit together with the other external MPI fields. */
  serverTransactionId?: string;
  /** External MPI: the 3-D Secure protocol message version (e.g., '2.1.0', '2.2.0'). Submit together with the other external MPI fields. */
  messageVersion?: string;
  /** External MPI: the 3-D Secure directory server transaction status. Only a successful authentication status is accepted. Submit together with the other external MPI fields. */
  transactionStatus?: string;
  additionalProperties?: Record<string, unknown>;
}

export const chargeCreateRequestThreeDsSchema: Schema<ChargeCreateRequestThreeDs> = typedExpandoObject(
  {
    redirectEndpoint: ['redirect_endpoint', optional(string())],
    mode: ['mode', optional(chargeCreateRequestThreeDsModeSchema)],
    authenticationValue: ['authentication_value', optional(string())],
    eci: ['eci', optional(string())],
    dsTransactionId: ['ds_transaction_id', optional(string())],
    serverTransactionId: ['server_transaction_id', optional(string())],
    messageVersion: ['message_version', optional(string())],
    transactionStatus: ['transaction_status', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
