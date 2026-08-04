/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BaseOnlineDataBrand
 */
export enum BaseOnlineDataBrand {
  AlipayOnline = 'alipay_online',
  AlipayPlusOnline = 'alipay_plus_online',
  PayPayOnline = 'pay_pay_online',
  WeChatOnline = 'we_chat_online',
  DBaraiOnline = 'd_barai_online',
}

/**
 * Schema for BaseOnlineDataBrand
 */
export const baseOnlineDataBrandSchema: Schema<BaseOnlineDataBrand> = stringEnum(
  BaseOnlineDataBrand
);
