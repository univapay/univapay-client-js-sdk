/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for ChargeEvent
 */
export enum ChargeEvent {
  ChargeUpdated = 'charge_updated',
  ChargeFinished = 'charge_finished',
}

/**
 * Schema for ChargeEvent
 */
export const chargeEventSchema: Schema<ChargeEvent> = stringEnum(ChargeEvent);
