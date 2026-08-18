
# Checkout Theme

Widget theme applied to checkout.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutTheme`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `colors` | [`CheckoutThemeColors \| undefined`](../../doc/models/checkout-theme-colors.md) | Optional | Hex colors applied to the checkout widget. Always resolves to the platform defaults shown here when not customized — never `null`. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutTheme } from 'univapay-client-sdk';

const checkoutTheme: CheckoutTheme = {
  colors: {
    mainBackground: 'main_background8',
    secondaryBackground: 'secondary_background6',
    mainColor: 'main_color0',
    mainText: 'main_text4',
    primaryText: 'primary_text8',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

