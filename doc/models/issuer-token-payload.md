
# Issuer Token Payload

A dictionary containing necessary key-value pairs for sending the request.

*This model accepts additional fields of type unknown.*

## Structure

`IssuerTokenPayload`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `requestData` | `string \| undefined` | Optional | Generic payload key used by most payment providers. |
| `sSpcd` | `string \| undefined` | Optional | d-barai payment service code. |
| `sCptok` | `string \| undefined` | Optional | d-barai coupon token. |
| `sTerkn` | `string \| undefined` | Optional | d-barai terminal key. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { IssuerTokenPayload } from 'univapay-client-sdk';

const issuerTokenPayload: IssuerTokenPayload = {
  requestData: 'request_data2',
  sSpcd: 'sSpcd2',
  sCptok: 'sCptok4',
  sTerkn: 'sTerkn2',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

