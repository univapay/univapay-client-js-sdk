
# Generic Metadata

A free-form dictionary for custom metadata.

*This model accepts additional fields of type [GenericMetadataValue](../../doc/models/containers/generic-metadata-value.md).*

## Structure

`GenericMetadata`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `orderId` | `string \| undefined` | Optional | Example of a custom metadata key. |
| `univapayName` | `string \| undefined` | Optional | Consumer name passed to payment processors that require it (e.g., konbini, bank transfer). |
| `univapayPhoneNumber` | `string \| undefined` | Optional | Consumer phone number passed to payment processors that require it. |
| `additionalProperties` | [`Record<string, GenericMetadataValue>`](../../doc/models/containers/generic-metadata-value.md) | Optional | Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects. |

## Example

```ts
import { GenericMetadata } from 'univapay-client-sdk';

const genericMetadata: GenericMetadata = {
  orderId: '12345',
};
```

