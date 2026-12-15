# Transaction History

```ts
const transactionHistoryApi = new TransactionHistoryApi(client);
```

## Class Name

`TransactionHistoryApi`

## Methods

* [List Transaction History](../../doc/controllers/transaction-history.md#list-transaction-history)
* [List Store Transaction History](../../doc/controllers/transaction-history.md#list-store-transaction-history)


# List Transaction History

Returns a paginated, searchable history of charges and refunds across all of the merchant's stores, combining both resource types into a single unified row shape.

```ts
async listTransactionHistory(
  mode?: TransactionHistoryMode,
  shortId?: string,
  from?: string,
  to?: string,
  status?: TransactionHistoryStatus,
  type?: TransactionHistoryType,
  search?: string,
  email?: string,
  id?: string,
  metadata?: string,
  cardExp?: string,
  cardLastFour?: string,
  cardholder?: string,
  cardBrand?: string[],
  brand?: string[],
  brands?: string[],
  currency?: string,
  serviceProvider?: TransactionHistoryServiceProvider,
  serviceProviders?: TransactionHistoryServiceProvider[],
  gatewayTransactionId?: string,
  bankTransferPaymentStatuses?: BankTransferPaymentStatus[],
  bankTransferLatestDepositDateFrom?: string,
  bankTransferLatestDepositDateTo?: string,
  limit?: number,
  cursor?: string,
  cursorDirection?: CursorDirectionQuery,
  requestOptions?: RequestOptions
): Promise<ApiResponse<TransactionHistoryList>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `mode` | [`TransactionHistoryMode \| undefined`](../../doc/models/transaction-history-mode.md) | Query, Optional | Filter by environment mode. |
| `shortId` | `string \| undefined` | Query, Optional | Filter by the last 6 characters of a resource's UUID. Must be exactly 6 characters. |
| `from` | `string \| undefined` | Query, Optional | Show rows created on or after this date. Accepts epoch-millis or an ISO-8601 date-time. Must not be later than `to`. |
| `to` | `string \| undefined` | Query, Optional | Show rows created on or before this date. Accepts epoch-millis or an ISO-8601 date-time. Must not be earlier than `from`. |
| `status` | [`TransactionHistoryStatus \| undefined`](../../doc/models/transaction-history-status.md) | Query, Optional | Filter by status. Accepts any charge or refund status value. |
| `type` | [`TransactionHistoryType \| undefined`](../../doc/models/transaction-history-type.md) | Query, Optional | Filter by row type. |
| `search` | `string \| undefined` | Query, Optional | Free-text search. An email address matches the customer email exactly, a 4-digit value matches the card's last four digits, and a `yyyy-MM` value matches the card expiration. Any other value matches the charge or refund ID (full UUID or last 6 characters), the charge ID of a refund, metadata, and the cardholder or customer name. Wrap a name in quotes (`"first last"`) for an exact match; an unquoted name matches partially. |
| `email` | `string \| undefined` | Query, Optional | Filter by email address. |
| `id` | `string \| undefined` | Query, Optional | Filter by exact charge or refund ID. |
| `metadata` | `string \| undefined` | Query, Optional | Filter by metadata. |
| `cardExp` | `string \| undefined` | Query, Optional | Filter by card expiration, in `yyyy-MM` format. |
| `cardLastFour` | `string \| undefined` | Query, Optional | Filter by the last 4 digits of the card. Must be exactly 4 characters. |
| `cardholder` | `string \| undefined` | Query, Optional | Filter by cardholder name. Partial match by default; wrap in quotes for an exact-phrase match. |
| `cardBrand` | `string[] \| undefined` | Query, Optional | Deprecated legacy alias of `brand`; use `brand` instead. Repeatable via the `[]` suffix (e.g. `card_brand[]=visa&card_brand[]=jcb`). Raw brand identifiers vary by payment type — see the `user_data.brand` field on this endpoint's response. |
| `brand` | `string[] \| undefined` | Query, Optional | Filter by brand. Repeatable via the `[]` suffix (e.g. `brand[]=visa&brand[]=jcb`). Raw brand identifiers vary by payment type — see the `user_data.brand` field on this endpoint's response. |
| `brands` | `string[] \| undefined` | Query, Optional | Deprecated legacy alias of `brand`; use `brand` instead. Repeatable via the `[]` suffix (e.g. `brands[]=visa&brands[]=jcb`). Raw brand identifiers vary by payment type — see the `user_data.brand` field on this endpoint's response. |
| `currency` | `string \| undefined` | Query, Optional | Filter by currency (ISO-4217). |
| `serviceProvider` | [`TransactionHistoryServiceProvider \| undefined`](../../doc/models/transaction-history-service-provider.md) | Query, Optional | Filter by service provider. |
| `serviceProviders` | [`TransactionHistoryServiceProvider[] \| undefined`](../../doc/models/transaction-history-service-provider.md) | Query, Optional | Filter by service provider. Repeatable via the `[]` suffix (e.g. `service_providers[]=credit&service_providers[]=paidy`). Must not be empty; duplicate values are deduplicated. |
| `gatewayTransactionId` | `string \| undefined` | Query, Optional | Filter by the gateway's own transaction ID (free text). |
| `bankTransferPaymentStatuses` | [`BankTransferPaymentStatus[] \| undefined`](../../doc/models/bank-transfer-payment-status.md) | Query, Optional | Filter bank transfer rows by payment status. Repeatable via the `[]` suffix (e.g. `bank_transfer_payment_statuses[]=unpaid&bank_transfer_payment_statuses[]=exact`). |
| `bankTransferLatestDepositDateFrom` | `string \| undefined` | Query, Optional | Start of the range (inclusive) for `bank_transfer_latest_deposit_date`. Accepts epoch-millis or an ISO-8601 date-time. |
| `bankTransferLatestDepositDateTo` | `string \| undefined` | Query, Optional | End of the range (inclusive) for `bank_transfer_latest_deposit_date`. Accepts epoch-millis or an ISO-8601 date-time. |
| `limit` | `number \| undefined` | Query, Optional | Maximum number of resources to return in one page.<br><br>**Default**: `10`<br><br>**Constraints**: `<= 100` |
| `cursor` | `string \| undefined` | Query, Optional | Cursor pointing to the resource after which pagination should continue. |
| `cursorDirection` | [`CursorDirectionQuery \| undefined`](../../doc/models/cursor-direction-query.md) | Query, Optional | Pagination direction relative to the supplied cursor.<br><br>**Default**: `CursorDirectionQuery.Desc` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Paginated transaction history.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`TransactionHistoryList`](../../doc/models/transaction-history-list.md).

## Example Usage

```ts
const mode = TransactionHistoryMode.Test;

const shortId = '8bfc29';

const from = '04/01/2026 00:00:00';

const to = '04/30/2026 23:59:59';

const status = TransactionHistoryStatus.Successful;

const type = TransactionHistoryType.Charge;

const search = 'Taro Yamada';

const email = 'user@example.com';

const id = '11ef0000-0000-4000-8000-000000000070';

const metadata = 'order_id: 12345';

const cardExp = '2026-04';

const cardLastFour = '4242';

const cardholder = 'TARO YAMADA';

const cardBrand: string[] = Liquid error: Value cannot be null. (Parameter 'key');

const brand: string[] = Liquid error: Value cannot be null. (Parameter 'key');

const brands: string[] = Liquid error: Value cannot be null. (Parameter 'key');

const currency = 'JPY';

const serviceProvider = TransactionHistoryServiceProvider.Credit;

const serviceProviders: TransactionHistoryServiceProvider[] = Liquid error: Value cannot be null. (Parameter 'key');

const gatewayTransactionId = 'gw-txn-00123456';

const bankTransferPaymentStatuses: BankTransferPaymentStatus[] = Liquid error: Value cannot be null. (Parameter 'key');

const bankTransferLatestDepositDateFrom = '04/01/2026 00:00:00';

const bankTransferLatestDepositDateTo = '04/30/2026 23:59:59';

const limit = 10;

const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

const cursorDirection = CursorDirectionQuery.Asc;

try {
  const response = await transactionHistoryApi.listTransactionHistory(
    mode,
    shortId,
    from,
    to,
    status,
    type,
    search,
    email,
    id,
    metadata,
    cardExp,
    cardLastFour,
    cardholder,
    cardBrand,
    brand,
    brands,
    currency,
    serviceProvider,
    serviceProviders,
    gatewayTransactionId,
    bankTransferPaymentStatuses,
    bankTransferLatestDepositDateFrom,
    bankTransferLatestDepositDateTo,
    limit,
    cursor,
    cursorDirection
  );

  // Extracting fully parsed response body.
  console.log(response.result);

  // Extracting response status code.
  console.log(response.statusCode);
  // Extracting response headers.
  console.log(response.headers);
  // Extracting response body of type `string | Stream`
  console.log(response.body);
} catch (error) {
  if (error instanceof ApiError) {
    // Extracting response error status code.
    console.log(error.statusCode);
    // Extracting response error headers.
    console.log(error.headers);
    // Extracting response error body of type `string | Stream`.
    console.log(error.body);
    if (error instanceof ExternalApiError) {
      console.log(error.result);
    }
  }
}
```

## Example Response *(as JSON)*

```json
{
  "items": [
    {
      "store_id": "11edf541-c42d-653c-8c3d-dfe0a55f95c0",
      "resource_id": "11ef0000-0000-4000-8000-000000000070",
      "charge_id": null,
      "amount": 1000,
      "currency": "JPY",
      "amount_formatted": 1000,
      "type": "charge",
      "status": "successful",
      "metadata": {},
      "created_on": "2024-05-01T12:34:56.789Z",
      "mode": "test",
      "merchant_name": "Test merchant",
      "store_name": "Test store",
      "payment_type": "card",
      "user_data": {
        "type": "charge",
        "cardholder_name": "Some Guy",
        "cardholder_email_address": "test4@univapay.com",
        "brand": "visa",
        "gateway": "test",
        "service_provider": "credit",
        "refunds": [
          {
            "refund_id": "11ef0000-0000-4000-8000-000000000010",
            "amount": 500,
            "currency": "JPY",
            "amount_formatted": 500,
            "status": "successful"
          }
        ]
      },
      "bank_transfer_payment_status": null,
      "bank_transfer_latest_deposit_date": null,
      "mcp_token_id": null,
      "charge_type": "normal"
    },
    {
      "store_id": "11edf541-c42d-653c-8c3d-dfe0a55f95c0",
      "resource_id": "11ef0000-0000-4000-8000-000000000010",
      "charge_id": "11ef0000-0000-4000-8000-000000000070",
      "amount": 500,
      "currency": "JPY",
      "amount_formatted": 500,
      "type": "refund",
      "status": "successful",
      "metadata": {},
      "created_on": "2024-05-01T13:00:00.000000Z",
      "mode": "test",
      "merchant_name": "Test merchant",
      "store_name": "Test store",
      "payment_type": "card",
      "user_data": {
        "type": "refund",
        "reason": "customer_request"
      },
      "bank_transfer_payment_status": null,
      "bank_transfer_latest_deposit_date": null,
      "mcp_token_id": null,
      "charge_type": null
    }
  ],
  "has_more": false,
  "total_hits": 2
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The request was invalid or could not be processed.  Common codes: VALIDATION_ERROR, INVALID_TOKEN_TYPE, NOT_SUPPORTED_BY_PROCESSOR. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# List Store Transaction History

Returns a paginated, searchable history of charges and refunds for a single store, combining both resource types into a single unified row shape.

```ts
async listStoreTransactionHistory(
  storeId: string,
  mode?: TransactionHistoryMode,
  shortId?: string,
  from?: string,
  to?: string,
  status?: TransactionHistoryStatus,
  type?: TransactionHistoryType,
  search?: string,
  email?: string,
  id?: string,
  metadata?: string,
  cardExp?: string,
  cardLastFour?: string,
  cardholder?: string,
  cardBrand?: string[],
  brand?: string[],
  brands?: string[],
  currency?: string,
  serviceProvider?: TransactionHistoryServiceProvider,
  serviceProviders?: TransactionHistoryServiceProvider[],
  gatewayTransactionId?: string,
  bankTransferPaymentStatuses?: BankTransferPaymentStatus[],
  bankTransferLatestDepositDateFrom?: string,
  bankTransferLatestDepositDateTo?: string,
  limit?: number,
  cursor?: string,
  cursorDirection?: CursorDirectionQuery,
  requestOptions?: RequestOptions
): Promise<ApiResponse<TransactionHistoryList>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `storeId` | `string` | Template, Required | The unique identifier of the store. |
| `mode` | [`TransactionHistoryMode \| undefined`](../../doc/models/transaction-history-mode.md) | Query, Optional | Filter by environment mode. |
| `shortId` | `string \| undefined` | Query, Optional | Filter by the last 6 characters of a resource's UUID. Must be exactly 6 characters. |
| `from` | `string \| undefined` | Query, Optional | Show rows created on or after this date. Accepts epoch-millis or an ISO-8601 date-time. Must not be later than `to`. |
| `to` | `string \| undefined` | Query, Optional | Show rows created on or before this date. Accepts epoch-millis or an ISO-8601 date-time. Must not be earlier than `from`. |
| `status` | [`TransactionHistoryStatus \| undefined`](../../doc/models/transaction-history-status.md) | Query, Optional | Filter by status. Accepts any charge or refund status value. |
| `type` | [`TransactionHistoryType \| undefined`](../../doc/models/transaction-history-type.md) | Query, Optional | Filter by row type. |
| `search` | `string \| undefined` | Query, Optional | Free-text search. An email address matches the customer email exactly, a 4-digit value matches the card's last four digits, and a `yyyy-MM` value matches the card expiration. Any other value matches the charge or refund ID (full UUID or last 6 characters), the charge ID of a refund, metadata, and the cardholder or customer name. Wrap a name in quotes (`"first last"`) for an exact match; an unquoted name matches partially. |
| `email` | `string \| undefined` | Query, Optional | Filter by email address. |
| `id` | `string \| undefined` | Query, Optional | Filter by exact charge or refund ID. |
| `metadata` | `string \| undefined` | Query, Optional | Filter by metadata. |
| `cardExp` | `string \| undefined` | Query, Optional | Filter by card expiration, in `yyyy-MM` format. |
| `cardLastFour` | `string \| undefined` | Query, Optional | Filter by the last 4 digits of the card. Must be exactly 4 characters. |
| `cardholder` | `string \| undefined` | Query, Optional | Filter by cardholder name. Partial match by default; wrap in quotes for an exact-phrase match. |
| `cardBrand` | `string[] \| undefined` | Query, Optional | Deprecated legacy alias of `brand`; use `brand` instead. Repeatable via the `[]` suffix (e.g. `card_brand[]=visa&card_brand[]=jcb`). Raw brand identifiers vary by payment type — see the `user_data.brand` field on this endpoint's response. |
| `brand` | `string[] \| undefined` | Query, Optional | Filter by brand. Repeatable via the `[]` suffix (e.g. `brand[]=visa&brand[]=jcb`). Raw brand identifiers vary by payment type — see the `user_data.brand` field on this endpoint's response. |
| `brands` | `string[] \| undefined` | Query, Optional | Deprecated legacy alias of `brand`; use `brand` instead. Repeatable via the `[]` suffix (e.g. `brands[]=visa&brands[]=jcb`). Raw brand identifiers vary by payment type — see the `user_data.brand` field on this endpoint's response. |
| `currency` | `string \| undefined` | Query, Optional | Filter by currency (ISO-4217). |
| `serviceProvider` | [`TransactionHistoryServiceProvider \| undefined`](../../doc/models/transaction-history-service-provider.md) | Query, Optional | Filter by service provider. |
| `serviceProviders` | [`TransactionHistoryServiceProvider[] \| undefined`](../../doc/models/transaction-history-service-provider.md) | Query, Optional | Filter by service provider. Repeatable via the `[]` suffix (e.g. `service_providers[]=credit&service_providers[]=paidy`). Must not be empty; duplicate values are deduplicated. |
| `gatewayTransactionId` | `string \| undefined` | Query, Optional | Filter by the gateway's own transaction ID (free text). |
| `bankTransferPaymentStatuses` | [`BankTransferPaymentStatus[] \| undefined`](../../doc/models/bank-transfer-payment-status.md) | Query, Optional | Filter bank transfer rows by payment status. Repeatable via the `[]` suffix (e.g. `bank_transfer_payment_statuses[]=unpaid&bank_transfer_payment_statuses[]=exact`). |
| `bankTransferLatestDepositDateFrom` | `string \| undefined` | Query, Optional | Start of the range (inclusive) for `bank_transfer_latest_deposit_date`. Accepts epoch-millis or an ISO-8601 date-time. |
| `bankTransferLatestDepositDateTo` | `string \| undefined` | Query, Optional | End of the range (inclusive) for `bank_transfer_latest_deposit_date`. Accepts epoch-millis or an ISO-8601 date-time. |
| `limit` | `number \| undefined` | Query, Optional | Maximum number of resources to return in one page.<br><br>**Default**: `10`<br><br>**Constraints**: `<= 100` |
| `cursor` | `string \| undefined` | Query, Optional | Cursor pointing to the resource after which pagination should continue. |
| `cursorDirection` | [`CursorDirectionQuery \| undefined`](../../doc/models/cursor-direction-query.md) | Query, Optional | Pagination direction relative to the supplied cursor.<br><br>**Default**: `CursorDirectionQuery.Desc` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Paginated transaction history for the store.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`TransactionHistoryList`](../../doc/models/transaction-history-list.md).

## Example Usage

```ts
const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

const mode = TransactionHistoryMode.Test;

const shortId = '8bfc29';

const from = '04/01/2026 00:00:00';

const to = '04/30/2026 23:59:59';

const status = TransactionHistoryStatus.Successful;

const type = TransactionHistoryType.Charge;

const search = 'Taro Yamada';

const email = 'user@example.com';

const id = '11ef0000-0000-4000-8000-000000000070';

const metadata = 'order_id: 12345';

const cardExp = '2026-04';

const cardLastFour = '4242';

const cardholder = 'TARO YAMADA';

const cardBrand: string[] = Liquid error: Value cannot be null. (Parameter 'key');

const brand: string[] = Liquid error: Value cannot be null. (Parameter 'key');

const brands: string[] = Liquid error: Value cannot be null. (Parameter 'key');

const currency = 'JPY';

const serviceProvider = TransactionHistoryServiceProvider.Credit;

const serviceProviders: TransactionHistoryServiceProvider[] = Liquid error: Value cannot be null. (Parameter 'key');

const gatewayTransactionId = 'gw-txn-00123456';

const bankTransferPaymentStatuses: BankTransferPaymentStatus[] = Liquid error: Value cannot be null. (Parameter 'key');

const bankTransferLatestDepositDateFrom = '04/01/2026 00:00:00';

const bankTransferLatestDepositDateTo = '04/30/2026 23:59:59';

const limit = 10;

const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

const cursorDirection = CursorDirectionQuery.Asc;

try {
  const response = await transactionHistoryApi.listStoreTransactionHistory(
    storeId,
    mode,
    shortId,
    from,
    to,
    status,
    type,
    search,
    email,
    id,
    metadata,
    cardExp,
    cardLastFour,
    cardholder,
    cardBrand,
    brand,
    brands,
    currency,
    serviceProvider,
    serviceProviders,
    gatewayTransactionId,
    bankTransferPaymentStatuses,
    bankTransferLatestDepositDateFrom,
    bankTransferLatestDepositDateTo,
    limit,
    cursor,
    cursorDirection
  );

  // Extracting fully parsed response body.
  console.log(response.result);

  // Extracting response status code.
  console.log(response.statusCode);
  // Extracting response headers.
  console.log(response.headers);
  // Extracting response body of type `string | Stream`
  console.log(response.body);
} catch (error) {
  if (error instanceof ApiError) {
    // Extracting response error status code.
    console.log(error.statusCode);
    // Extracting response error headers.
    console.log(error.headers);
    // Extracting response error body of type `string | Stream`.
    console.log(error.body);
    if (error instanceof ExternalApiError) {
      console.log(error.result);
    }
  }
}
```

## Example Response *(as JSON)*

```json
{
  "items": [
    {
      "store_id": "11edf541-c42d-653c-8c3d-dfe0a55f95c0",
      "resource_id": "11ef0000-0000-4000-8000-000000000072",
      "charge_id": null,
      "amount": 2500,
      "currency": "JPY",
      "amount_formatted": 2500,
      "type": "charge",
      "status": "awaiting",
      "metadata": {},
      "created_on": "2024-05-03T10:00:00.000000Z",
      "mode": "live",
      "merchant_name": "Test merchant",
      "store_name": "Test store",
      "payment_type": "bank_transfer",
      "user_data": {
        "type": "charge",
        "cardholder_email_address": "test_bank_transfer@test.com",
        "brand": "aozora_bank",
        "gateway": "aozora_bank",
        "service_provider": "bank_transfer",
        "refunds": []
      },
      "bank_transfer_payment_status": "unpaid",
      "bank_transfer_latest_deposit_date": null,
      "mcp_token_id": null,
      "charge_type": "normal"
    }
  ],
  "has_more": false,
  "total_hits": 1
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The request was invalid or could not be processed.  Common codes: VALIDATION_ERROR, INVALID_TOKEN_TYPE, NOT_SUPPORTED_BY_PROCESSOR. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |

