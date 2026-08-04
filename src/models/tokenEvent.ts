/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TokenEvent
 */
export enum TokenEvent {
  TokenCreated = 'token_created',
  TokenUpdated = 'token_updated',
  TokenThreeDSUpdated = 'token_three_d_s_updated',
  TokenCvvAuthUpdated = 'token_cvv_auth_updated',
  TokenCvvAuthCheckUpdated = 'token_cvv_auth_check_updated',
  TokenReplaced = 'token_replaced',
  RecurringTokenDeleted = 'recurring_token_deleted',
}

/**
 * Schema for TokenEvent
 */
export const tokenEventSchema: Schema<TokenEvent> = stringEnum(TokenEvent);
