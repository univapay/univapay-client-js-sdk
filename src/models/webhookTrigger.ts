/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for WebhookTrigger
 */
export enum WebhookTrigger {
  TokenCreated = 'token_created',
  TokenUpdated = 'token_updated',
  TokenThreeDSUpdated = 'token_three_d_s_updated',
  TokenCvvAuthUpdated = 'token_cvv_auth_updated',
  TokenCvvAuthCheckUpdated = 'token_cvv_auth_check_updated',
  TokenReplaced = 'token_replaced',
  ChargeUpdated = 'charge_updated',
  ChargeFinished = 'charge_finished',
  RefundFinished = 'refund_finished',
  CancelFinished = 'cancel_finished',
  CustomsDeclarationFinished = 'customs_declaration_finished',
  RecurringTokenDeleted = 'recurring_token_deleted',
  BankTransferStatusUpdated = 'bank_transfer_status_updated',
  SubscriptionCreated = 'subscription_created',
  SubscriptionPayment = 'subscription_payment',
  SubscriptionCompleted = 'subscription_completed',
  SubscriptionFailure = 'subscription_failure',
  SubscriptionCanceled = 'subscription_canceled',
  SubscriptionSuspended = 'subscription_suspended',
}

/**
 * Schema for WebhookTrigger
 */
export const webhookTriggerSchema: Schema<WebhookTrigger> = stringEnum(
  WebhookTrigger
);
