
# Three Ds Issuer Token

3-D Secure issuer token payload.

*This model accepts additional fields of type unknown.*

## Structure

`ThreeDsIssuerToken`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paymentType` | `string` | Required, Constant | Only 'card' is supported for 3-D Secure issuer tokens.<br><br>**Value**: `'card'` |
| `issuerToken` | `string` | Required | The 3-D Secure authentication URL to which the client must send the request. |
| `callMethod` | `string` | Required, Constant | Execution method. Currently, only 'http_post' is supported.<br><br>**Value**: `'http_post'` |
| `payload` | [`IssuerTokenPayload \| null \| undefined`](../../doc/models/issuer-token-payload.md) | Optional | Key-value pairs required to complete the payment action, or null if not applicable. Used when `call_method` is `http_post`. When present, this JSON must be converted by the client to match the expected `content_type` (e.g., transformed into an `application/x-www-form-urlencoded` string) before sending the POST request. |
| `contentType` | `string` | Required | The expected content type of the payload required by the card issuer's endpoint  (e.g., 'application/x-www-form-urlencoded; charset=UTF-8'). |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { ThreeDsIssuerToken } from 'univapay-client-sdk';

const threeDsIssuerToken: ThreeDsIssuerToken = {
  paymentType: 'card',
  issuerToken: 'https://example.com/resource',
  callMethod: 'http_post',
  contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
  payload: {
    requestData: 'example',
    sSpcd: 'sSpcd6',
    sCptok: 'sCptok0',
    sTerkn: 'sTerkn6',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

