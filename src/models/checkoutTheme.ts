/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import {
  CheckoutThemeColors,
  checkoutThemeColorsSchema,
} from './checkoutThemeColors.js';

/** Widget theme applied to checkout. */
export interface CheckoutTheme {
  /** Hex colors applied to the checkout widget. Always resolves to the platform defaults shown here when not customized — never `null`. */
  colors?: CheckoutThemeColors;
  additionalProperties?: Record<string, unknown>;
}

export const checkoutThemeSchema: Schema<CheckoutTheme> = lazy(() =>
  typedExpandoObject(
    { colors: ['colors', optional(checkoutThemeColorsSchema)] },
    'additionalProperties',
    optional(unknown())
  )
);
