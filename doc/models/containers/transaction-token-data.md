
# Transaction Token Data

Transaction token data payload. The actual structure depends on `payment_type` — card, konbini, online (QR / 3DS), or bank transfer.

## Class Name

`TransactionTokenData`

## Cases

| Type |
|  --- |
| [`TokenResponseCardData`](../../../doc/models/token-response-card-data.md) |
| [`TokenResponseKonbiniData`](../../../doc/models/token-response-konbini-data.md) |
| [`TokenResponseOnlineData`](../../../doc/models/token-response-online-data.md) |
| [`TokenResponseBankTransferData`](../../../doc/models/token-response-bank-transfer-data.md) |

## TokenResponseCardData

### Initialization Code

#### Example

```ts
const value: TransactionTokenData = {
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
  },
  cvvAuthorize: {
    enabled: true,
    status: 'successful',
    chargeId: null,
    credentialsId: null,
    currency: 'JPY',
  },
  cvvAuthorizeCheck: {
    status: 'successful',
    chargeId: null,
    date: '2026-04-09T07:35:50Z',
  },
  threeDs: {
    enabled: true,
    status: TokenResponseCardDataThreeDsStatus.Successful,
    redirectEndpoint: null,
    redirectId: null,
    exempted: false,
    error: null,
  },
};
```

## TokenResponseKonbiniData

### Initialization Code

#### Example

```ts
const value: TransactionTokenData = {
  customerName: 'Taro Yamada',
  convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
  expirationPeriod: 'P7D',
  expirationTimeShift: null,
  phoneNumber: {
    countryCode: 81,
    localNumber: '08012341234',
  },
};
```

## TokenResponseOnlineData

### Initialization Code

#### Example

```ts
const value: TransactionTokenData = {
  brand: BaseOnlineDataBrand.WeChatOnline,
  callMethod: BaseOnlineDataCallMethod.Web,
  userIdentifier: 'wechat_open_id_12345',
};
```

## TokenResponseBankTransferData

### Initialization Code

#### Example

```ts
const value: TransactionTokenData = {
  brand: 'aozora_bank',
  expirationPeriod: 'PT168H',
  expirationTimeShift: '23:59:59+09:00',
  bankCode: '0310',
  bankName: 'GMOあおぞらネット銀行',
  branchCode: '123',
  branchName: 'Test Branch',
  accountNumber: '1234567',
  accountHolderName: 'TARO YAMADA',
};
```

