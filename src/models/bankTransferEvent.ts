/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for BankTransferEvent
 */
export enum BankTransferEvent {
  BankTransferStatusUpdated = 'bank_transfer_status_updated',
}

/**
 * Schema for BankTransferEvent
 */
export const bankTransferEventSchema: Schema<BankTransferEvent> = stringEnum(
  BankTransferEvent
);
