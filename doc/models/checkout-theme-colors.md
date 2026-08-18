
# Checkout Theme Colors

Hex colors applied to the checkout widget. Always resolves to the platform defaults shown here when not customized — never `null`.

*This model accepts additional fields of type unknown.*

## Structure

`CheckoutThemeColors`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `mainBackground` | `string \| undefined` | Optional | Main background color. |
| `secondaryBackground` | `string \| undefined` | Optional | Secondary background color. |
| `mainColor` | `string \| undefined` | Optional | Main accent color. |
| `mainText` | `string \| undefined` | Optional | Main text color. |
| `primaryText` | `string \| undefined` | Optional | Primary text color. |
| `secondaryText` | `string \| undefined` | Optional | Secondary text color. |
| `baseText` | `string \| undefined` | Optional | Base text color. |
| `bodyBackground` | `string \| undefined` | Optional | Body background color. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { CheckoutThemeColors } from 'univapay-client-sdk';

const checkoutThemeColors: CheckoutThemeColors = {
  mainBackground: '#FFFFFF',
  secondaryBackground: '#F5F8FC',
  mainColor: '#4C5F85',
  mainText: '#FFFFFF',
  primaryText: '#4C5F85',
  secondaryText: '#4C5F85',
  baseText: '#4C5F85',
  bodyBackground: '#FFFFFF',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

