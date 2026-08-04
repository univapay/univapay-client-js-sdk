
# Transaction Token Create Request Metadata

A free-form dictionary for custom metadata.

*This model accepts additional fields of type [TransactionTokenCreateMetadataProps](../../doc/models/containers/transaction-token-create-metadata-props.md).*

## Structure

`TransactionTokenCreateRequestMetadata`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `univapayReferenceId` | `string \| undefined` | Optional | Any arbitrary value (Free format). |
| `univapayCustomerId` | `string \| undefined` | Optional | Customer ID. |
| `univapayName` | `string \| undefined` | Optional | Consumer name passed to payment processors that require it (e.g., konbini, bank transfer). |
| `univapayPhoneNumber` | `string \| undefined` | Optional | Consumer phone number passed to payment processors that require it. |
| `additionalProperties` | [`Record<string, TransactionTokenCreateMetadataProps>`](../../doc/models/containers/transaction-token-create-metadata-props.md) | Optional | Transaction Token Create Metadata Props schema. |

## Example

```ts
import { TransactionTokenCreateRequestMetadata } from 'univapay-client-sdk';

const transactionTokenCreateRequestMetadata: TransactionTokenCreateRequestMetadata = {
  univapayReferenceId: 'ref-998877',
  univapayCustomerId: '0fd29949-07d5-4a91-8eaf-fbce0897d944',
  univapayName: 'univapay-name2',
  univapayPhoneNumber: 'univapay-phone-number6',
  additionalProperties: {
    'exampleAdditionalProperty': 'String8'
  },
};
```

