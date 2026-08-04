
# Issuer Token

Issuer token or bank transfer instruction payload.

*This model accepts additional fields of type unknown.*

## Structure

`IssuerToken`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `paymentType` | [`IssuerTokenPaymentType`](../../doc/models/issuer-token-payment-type.md) | Required | The type of payment method for the charge. |
| `issuerToken` | `string \| null \| undefined` | Optional | (Online) The token or payment URL provided by the payment provider for the consumer to execute. |
| `callMethod` | [`IssuerTokenCallMethod \| null \| undefined`](../../doc/models/issuer-token-call-method.md) | Optional | (Online) How the client should execute the token.  - `sdk` / `app`: Direct use in native app environments/SDKs. - `web`: Direct use in special extended browser environments. - `http_get` / `http_post`: Execute directly in a new browser window or iframe. |
| `payload` | [`IssuerTokenPayload \| null \| undefined`](../../doc/models/issuer-token-payload.md) | Optional | Key-value pairs required to complete the payment action, or null if not applicable. Used when `call_method` is `http_post`. When present, this JSON must be converted by the client to match the expected `content_type` (e.g., transformed into an `application/x-www-form-urlencoded` string) before sending the POST request. |
| `accountId` | `string \| null \| undefined` | Optional | (Bank Transfer) Unique ID of the bank account issued by the connected system. |
| `branchCode` | `string \| null \| undefined` | Optional | (Bank Transfer) Branch code. |
| `branchName` | `string \| null \| undefined` | Optional | (Bank Transfer) Branch name. |
| `accountHolderName` | `string \| null \| undefined` | Optional | (Bank Transfer) Account holder name. |
| `accountNumber` | `string \| null \| undefined` | Optional | (Bank Transfer) Account number. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  IssuerToken,
  IssuerTokenCallMethod,
  IssuerTokenPaymentType,
} from 'univapay-client-sdk';

const issuerToken: IssuerToken = {
  paymentType: IssuerTokenPaymentType.Online,
  issuerToken: 'https://example.com/payments/issuer',
  callMethod: IssuerTokenCallMethod.HttpPost,
  payload: {
    requestData: 'example',
    sSpcd: 'sSpcd6',
    sCptok: 'sCptok0',
    sTerkn: 'sTerkn6',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  accountId: 'account_id2',
  branchCode: 'branch_code8',
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

