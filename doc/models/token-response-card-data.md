
# Token Response Card Data

Token Response Card Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`TokenResponseCardData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `card` | [`TokenResponseCardDataCard \| undefined`](../../doc/models/token-response-card-data-card.md) | Optional | Token Response Card Data Card schema. |
| `billing` | [`TokenResponseCardDataBilling \| undefined`](../../doc/models/token-response-card-data-billing.md) | Optional | Token Response Card Data Billing schema. |
| `cvvAuthorize` | [`TokenResponseCardDataCvvAuthorize \| undefined`](../../doc/models/token-response-card-data-cvv-authorize.md) | Optional | Token Response Card Data Cvv Authorize schema. |
| `cvvAuthorizeCheck` | [`TokenResponseCardDataCvvAuthorizeCheck \| undefined`](../../doc/models/token-response-card-data-cvv-authorize-check.md) | Optional | Token Response Card Data Cvv Authorize Check schema. |
| `threeDs` | [`TokenResponseCardDataThreeDs \| undefined`](../../doc/models/token-response-card-data-three-ds.md) | Optional | Token Response Card Data Three Ds schema. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  TokenResponseCardData,
  TokenResponseCardDataThreeDsStatus,
} from 'univapay-client-sdk';

const tokenResponseCardData: TokenResponseCardData = {
  card: {
    cardholder: 'TARO YAMADA',
    expMonth: 12,
    expYear: 2026,
    cardBin: '424242',
    lastFour: '4242',
    brand: 'visa',
    cardType: 'credit',
    country: 'JP',
    category: 'standard',
    issuer: null,
    subBrand: 'none',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  billing: {
    line1: '1-1-1',
    line2: 'Shibakoen',
    state: 'Tokyo',
    city: 'Minato',
    country: 'JP',
    zip: '105-0011',
    phoneNumber: {
      countryCode: 81,
      localNumber: '08012341234',
    },
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  cvvAuthorize: {
    enabled: true,
    status: 'successful',
    chargeId: null,
    credentialsId: null,
    currency: 'JPY',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  cvvAuthorizeCheck: {
    status: 'successful',
    chargeId: null,
    date: '2026-04-09T07:35:50Z',
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  threeDs: {
    enabled: true,
    status: TokenResponseCardDataThreeDsStatus.Successful,
    redirectEndpoint: null,
    redirectId: null,
    exempted: false,
    error: null,
    additionalProperties: {
      'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
    },
  },
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

