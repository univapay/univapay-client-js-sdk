/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for TerminateWithStatus
 */
export enum TerminateWithStatus {
  Suspended = 'suspended',
  Canceled = 'canceled',
}

/**
 * Schema for TerminateWithStatus
 */
export const terminateWithStatusSchema: Schema<TerminateWithStatus> = stringEnum(
  TerminateWithStatus
);
