/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CustomsDeclarationWebhookStatus
 */
export enum CustomsDeclarationWebhookStatus {
  Pending = 'pending',
  Successful = 'successful',
  Failed = 'failed',
  Error = 'error',
}

/**
 * Schema for CustomsDeclarationWebhookStatus
 */
export const customsDeclarationWebhookStatusSchema: Schema<CustomsDeclarationWebhookStatus> = stringEnum(
  CustomsDeclarationWebhookStatus
);
