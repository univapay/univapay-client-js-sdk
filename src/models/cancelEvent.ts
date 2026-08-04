/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CancelEvent
 */
export enum CancelEvent {
  CancelFinished = 'cancel_finished',
}

/**
 * Schema for CancelEvent
 */
export const cancelEventSchema: Schema<CancelEvent> = stringEnum(CancelEvent);
