
# Enable Token Three Ds Request

Request payload for enabling 3DS on a recurring token. Both the body and `redirect_endpoint` are optional.

*This model accepts additional fields of type unknown.*

## Structure

`EnableTokenThreeDsRequest`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `redirectEndpoint` | `string \| undefined` | Optional | URL to redirect the customer to after 3DS authentication. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { EnableTokenThreeDsRequest } from 'univapay-client-sdk';

const enableTokenThreeDsRequest: EnableTokenThreeDsRequest = {
};
```

