/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  nullable,
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  BaseOnlineDataBrand,
  baseOnlineDataBrandSchema,
} from './baseOnlineDataBrand.js';
import {
  BaseOnlineDataCallMethod,
  baseOnlineDataCallMethodSchema,
} from './baseOnlineDataCallMethod.js';
import {
  BaseOnlineDataOsType,
  baseOnlineDataOsTypeSchema,
} from './baseOnlineDataOsType.js';
import {
  BaseOnlineDataUserIdentifierSource,
  baseOnlineDataUserIdentifierSourceSchema,
} from './baseOnlineDataUserIdentifierSource.js';

/** Token Response Online Data schema. */
export interface TokenResponseOnlineData {
  /** Base Online Data Brand schema. `alipay_china`, `alipay_hk`, `gcash`, `dana`, `truemoney`, `kakaopay`, `tng`, `rabbit_line_pay`, `bpi`, `boost`, `tinaba`, `naver_pay`, `toss_pay`, `maya`, `grab_sg`, `kredivo_id`, `k_plus`, and `kaspi_kz` are Alipay+ regional wallets routed through the `alipay_plus_online` gateway family. */
  brand?: BaseOnlineDataBrand;
  /** Base Online Data Call Method schema. */
  callMethod?: BaseOnlineDataCallMethod;
  /** Base Online Data Os Type schema. */
  osType?: BaseOnlineDataOsType | null;
  /** Consumer specific identifier required by some gateways for fraud prevention. */
  userIdentifier?: string | null;
  /** The source of the user identifier */
  userIdentifierSource?: BaseOnlineDataUserIdentifierSource | null;
  /** Token provided by the issuer (if applicable). */
  issuerToken?: string | null;
  /** Additional payload from the issuer. */
  issuerTokenPayload?: string | null;
  additionalProperties?: Record<string, unknown>;
}

export const tokenResponseOnlineDataSchema: Schema<TokenResponseOnlineData> = typedExpandoObject(
  {
    brand: ['brand', optional(baseOnlineDataBrandSchema)],
    callMethod: ['call_method', optional(baseOnlineDataCallMethodSchema)],
    osType: ['os_type', optional(nullable(baseOnlineDataOsTypeSchema))],
    userIdentifier: ['user_identifier', optional(nullable(string()))],
    userIdentifierSource: [
      'user_identifier_source',
      optional(nullable(baseOnlineDataUserIdentifierSourceSchema)),
    ],
    issuerToken: ['issuer_token', optional(nullable(string()))],
    issuerTokenPayload: ['issuer_token_payload', optional(nullable(string()))],
  },
  'additionalProperties',
  optional(unknown())
);
