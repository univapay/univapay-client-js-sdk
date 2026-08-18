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
  AlipayChina = 'alipay_china',
  AlipayHk = 'alipay_hk',
  Gcash = 'gcash',
  Dana = 'dana',
  Truemoney = 'truemoney',
  Kakaopay = 'kakaopay',
  Tng = 'tng',
  RabbitLinePay = 'rabbit_line_pay',
  Bpi = 'bpi',
  Boost = 'boost',
  Tinaba = 'tinaba',
  NaverPay = 'naver_pay',
  TossPay = 'toss_pay',
  Maya = 'maya',
  GrabSg = 'grab_sg',
  KredivoId = 'kredivo_id',
  KPlus = 'k_plus',
  KaspiKz = 'kaspi_kz',
}

/**
 * Schema for BaseOnlineDataBrand
 */
export const baseOnlineDataBrandSchema: Schema<BaseOnlineDataBrand> = stringEnum(
  BaseOnlineDataBrand
);
