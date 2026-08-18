/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  optional,
  Schema,
  string,
  typedExpandoObject,
  unknown,
} from '../schema.js';

/** Hex colors applied to the checkout widget. Always resolves to the platform defaults shown here when not customized — never `null`. */
export interface CheckoutThemeColors {
  /** Main background color. */
  mainBackground?: string;
  /** Secondary background color. */
  secondaryBackground?: string;
  /** Main accent color. */
  mainColor?: string;
  /** Main text color. */
  mainText?: string;
  /** Primary text color. */
  primaryText?: string;
  /** Secondary text color. */
  secondaryText?: string;
  /** Base text color. */
  baseText?: string;
  /** Body background color. */
  bodyBackground?: string;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutThemeColorsSchema: Schema<CheckoutThemeColors> = typedExpandoObject(
  {
    mainBackground: ['main_background', optional(string())],
    secondaryBackground: ['secondary_background', optional(string())],
    mainColor: ['main_color', optional(string())],
    mainText: ['main_text', optional(string())],
    primaryText: ['primary_text', optional(string())],
    secondaryText: ['secondary_text', optional(string())],
    baseText: ['base_text', optional(string())],
    bodyBackground: ['body_background', optional(string())],
  },
  'additionalProperties',
  optional(unknown())
);
