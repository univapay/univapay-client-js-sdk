/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CursorDirectionQuery
 */
export enum CursorDirectionQuery {
  Asc = 'asc',
  Desc = 'desc',
}

/**
 * Schema for CursorDirectionQuery
 */
export const cursorDirectionQuerySchema: Schema<CursorDirectionQuery> = stringEnum(
  CursorDirectionQuery
);
