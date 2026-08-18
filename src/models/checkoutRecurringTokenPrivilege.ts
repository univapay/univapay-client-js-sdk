/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CheckoutRecurringTokenPrivilege
 */
export enum CheckoutRecurringTokenPrivilege {
  None = 'none',
  Bounded = 'bounded',
  Infinite = 'infinite',
}

/**
 * Schema for CheckoutRecurringTokenPrivilege
 */
export const checkoutRecurringTokenPrivilegeSchema: Schema<CheckoutRecurringTokenPrivilege> = stringEnum(
  CheckoutRecurringTokenPrivilege
);
