
# Transaction Token

Stored transaction token resource. `payment_type` discriminates which variant applies — and therefore the concrete shape of `data` — per the mapping above.

## Class Name

`TransactionToken`

## Cases

| Type |
|  --- |
| [`CardTransactionToken`](../../../doc/models/card-transaction-token.md) |
| [`KonbiniTransactionToken`](../../../doc/models/konbini-transaction-token.md) |
| [`OnlineTransactionToken`](../../../doc/models/online-transaction-token.md) |
| [`BankTransferTransactionToken`](../../../doc/models/bank-transfer-transaction-token.md) |
| [`PaidyTransactionToken`](../../../doc/models/paidy-transaction-token.md) |
| [`QrScanTransactionToken`](../../../doc/models/qr-scan-transaction-token.md) |
| [`QrMerchantTransactionToken`](../../../doc/models/qr-merchant-transaction-token.md) |

## CardTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'card',
  data: {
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
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

## KonbiniTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'konbini',
  data: {
    customerName: 'Taro Yamada',
    convenienceStore: BaseKonbiniDataConvenienceStore.SevenEleven,
    expirationPeriod: 'P7D',
    expirationTimeShift: null,
    phoneNumber: {
      countryCode: 81,
      localNumber: '08012341234',
    },
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

## OnlineTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'online',
  data: {
    brand: BaseOnlineDataBrand.WeChatOnline,
    callMethod: BaseOnlineDataCallMethod.Web,
    userIdentifier: 'wechat_open_id_12345',
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

## BankTransferTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'bank_transfer',
  data: {
    brand: 'aozora_bank',
    expirationPeriod: 'PT168H',
    expirationTimeShift: '23:59:59+09:00',
    bankCode: '0310',
    bankName: 'GMOあおぞらネット銀行',
    branchCode: '123',
    branchName: 'Test Branch',
    accountNumber: '1234567',
    accountHolderName: 'TARO YAMADA',
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

## PaidyTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'paidy',
  data: {
    paidyToken: 'paidy-token-abc123',
    phoneNumber: '08012341234',
    shippingAddress: {
      zip: '105-0011',
      line1: '1-1-1',
      city: 'Minato',
      state: 'Tokyo',
    },
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

## QrScanTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'qr_scan',
  data: {
    brand: 'pay_pay',
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

## QrMerchantTransactionToken

### Initialization Code

#### Example

```ts
const value: TransactionToken = {
  paymentType: 'qr_merchant',
  data: {
    qrImageUrl: '71001234567890202604141200450',
    brand: 'pay_pay_merchant',
  },
  id: '6426bbd2-17bd-41bf-883b-1fe970db48ee',
  storeId: 'fc264608-9a9e-495e-844e-a08129a81af4',
  email: 'test@univapay.com',
  active: true,
  mode: TransactionTokenMode.Live,
  type: TransactionTokenType.OneTime,
  usageLimit: 'example',
  confirmed: true,
  metadata: {
    'customer_id': 'cust_12345'
  },
  createdOn: '2026-04-09T07:35:50Z',
  updatedOn: '2026-04-09T07:35:50Z',
  lastUsedOn: '2026-04-09T07:35:50.000000Z',
};
```

