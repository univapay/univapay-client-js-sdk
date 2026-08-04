
# Merchant Webhook Customer Management Configuration

Customer-management defaults.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookCustomerManagementConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `enabled` | `boolean \| null \| undefined` | Optional | Enables customer-management features. |
| `defaultRoles` | `string[] \| null \| undefined` | Optional | Roles applied to newly created customers. |
| `defaultMode` | `string \| null \| undefined` | Optional | Default processing mode assigned to new customer records. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookCustomerManagementConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookCustomerManagementConfiguration: MerchantWebhookCustomerManagementConfiguration = {
  enabled: true,
  defaultRoles: [
    'end_user'
  ],
  defaultMode: 'live',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

