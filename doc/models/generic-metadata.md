
# Generic Metadata

A free-form dictionary for custom metadata (for example `order_id`). Reserved keys: `univapay-name` (consumer name) and `univapay-phone-number` (consumer phone number), passed to payment processors that require them (e.g., konbini, bank transfer). Values that look like numbers may be returned as numbers, even when sent as strings, so read every value as `GenericMetadataValue`.

*This model accepts additional fields of type [GenericMetadataValue](../../doc/models/containers/generic-metadata-value.md).*

## Structure

`GenericMetadata`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `orderId` | [`GenericMetadataValue \| undefined`](../../doc/models/containers/generic-metadata-value.md) | Optional | Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. |
| `univapayName` | [`GenericMetadataValue \| undefined`](../../doc/models/containers/generic-metadata-value.md) | Optional | Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. |
| `univapayPhoneNumber` | [`GenericMetadataValue \| undefined`](../../doc/models/containers/generic-metadata-value.md) | Optional | Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. |
| `additionalProperties` | [`Record<string, GenericMetadataValue>`](../../doc/models/containers/generic-metadata-value.md) | Optional | Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. |

## Example

```ts
import { GenericMetadata } from 'univapay-client-sdk';

const genericMetadata: GenericMetadata = {
  orderId: '12345',
};
```

