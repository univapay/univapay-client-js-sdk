/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for RefundEvent
 */
export enum RefundEvent {
  RefundFinished = 'refund_finished',
}

/**
 * Schema for RefundEvent
 */
export const refundEventSchema: Schema<RefundEvent> = stringEnum(RefundEvent);
