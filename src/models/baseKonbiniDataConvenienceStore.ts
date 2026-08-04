/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BaseKonbiniDataConvenienceStore
 */
export enum BaseKonbiniDataConvenienceStore {
  SevenEleven = 'seven_eleven',
  FamilyMart = 'family_mart',
  Lawson = 'lawson',
  MiniStop = 'mini_stop',
  SeicoMart = 'seico_mart',
  PayEasy = 'pay_easy',
  DailyYamazaki = 'daily_yamazaki',
  YamazakiDailyStore = 'yamazaki_daily_store',
}

/**
 * Schema for BaseKonbiniDataConvenienceStore
 */
export const baseKonbiniDataConvenienceStoreSchema: Schema<BaseKonbiniDataConvenienceStore> = stringEnum(
  BaseKonbiniDataConvenienceStore
);
