
# Transaction Token Create Request Data

Transaction Token Create Request Data schema.

## Class Name

`TransactionTokenCreateRequestData`

## Cases

| Type |
|  --- |
| [`TokenCreateCardData`](../../../doc/models/token-create-card-data.md) |
| [`TokenCreateKonbiniData`](../../../doc/models/token-create-konbini-data.md) |
| [`TokenCreateOnlineData`](../../../doc/models/token-create-online-data.md) |
| [`TokenCreateBankTransferData`](../../../doc/models/token-create-bank-transfer-data.md) |
| [`TokenCreatePaidyData`](../../../doc/models/token-create-paidy-data.md) |
| [`TokenCreateQrScanData`](../../../doc/models/token-create-qr-scan-data.md) |
| [`TokenCreateQrMerchantData`](../../../doc/models/token-create-qr-merchant-data.md) |

## TokenCreateCardData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  cardNumber: '4242424242424242',
  expMonth: '12',
  expYear: '2026',
};
```

## TokenCreateKonbiniData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  customerName: 'Taro Yamada',
  convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
  phoneNumber: {
    countryCode: '81',
    localNumber: '08012341234',
  },
  expirationPeriod: 'P7D',
  expirationTimeShift: '23:59:59+09:00',
};
```

## TokenCreateOnlineData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  brand: BaseOnlineDataBrand.WeChatOnline,
  callMethod: BaseOnlineDataCallMethod.Web,
  userIdentifier: 'wechat_open_id_12345',
};
```

## TokenCreateBankTransferData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  brand: 'aozora_bank',
  expirationPeriod: 'PT168H',
  expirationTimeShift: '23:59:59+09:00',
  name: 'Taro Yamada',
};
```

## TokenCreatePaidyData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  paidyToken: 'paidy-token-abc123',
  shippingAddress: {
    zip: '105-0011',
    line1: '1-1-1',
    city: 'Minato',
    state: 'Tokyo',
  },
  phoneNumber: '08012341234',
};
```

## TokenCreateQrScanData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  scannedQr: '091234567890123456789012345',
};
```

## TokenCreateQrMerchantData

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateRequestData = {
  brand: 'pay_pay_merchant',
};
```

