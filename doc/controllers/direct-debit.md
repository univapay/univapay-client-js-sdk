# Direct Debit

```ts
const directDebitApi = new DirectDebitApi(client);
```

## Class Name

`DirectDebitApi`

## Methods

* [Get Direct Debit Configuration](../../doc/controllers/direct-debit.md#get-direct-debit-configuration)
* [Get Direct Debit Notification Configuration](../../doc/controllers/direct-debit.md#get-direct-debit-notification-configuration)
* [Get Direct Debit Current Schedule](../../doc/controllers/direct-debit.md#get-direct-debit-current-schedule)
* [List Direct Debit Bank Accounts](../../doc/controllers/direct-debit.md#list-direct-debit-bank-accounts)
* [Create Direct Debit Bank Account](../../doc/controllers/direct-debit.md#create-direct-debit-bank-account)
* [Get Direct Debit Bank Account](../../doc/controllers/direct-debit.md#get-direct-debit-bank-account)
* [Update Direct Debit Bank Account](../../doc/controllers/direct-debit.md#update-direct-debit-bank-account)
* [Deactivate Direct Debit Bank Account](../../doc/controllers/direct-debit.md#deactivate-direct-debit-bank-account)
* [Reenable Direct Debit Bank Account](../../doc/controllers/direct-debit.md#reenable-direct-debit-bank-account)
* [Create Direct Debit Bank Transfer](../../doc/controllers/direct-debit.md#create-direct-debit-bank-transfer)
* [List Direct Debit Bank Transfers](../../doc/controllers/direct-debit.md#list-direct-debit-bank-transfers)
* [Get Direct Debit Bank Transfer](../../doc/controllers/direct-debit.md#get-direct-debit-bank-transfer)
* [Update Direct Debit Bank Transfer](../../doc/controllers/direct-debit.md#update-direct-debit-bank-transfer)
* [Delete Direct Debit Bank Transfer](../../doc/controllers/direct-debit.md#delete-direct-debit-bank-transfer)


# Get Direct Debit Configuration

Retrieves the merchant's direct debit configuration — whether direct debit is enabled and which monthly debit cycle applies.

```ts
async getDirectDebitConfiguration(
  merchantId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitMerchantConfiguration>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Direct Debit Configuration

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitMerchantConfiguration`](../../doc/models/direct-debit-merchant-configuration.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

try {
  const response = await directDebitApi.getDirectDebitConfiguration(merchantId);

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
  "legacy_id": "1283794",
  "enabled": true,
  "debit_date": "fourteen",
  "consignor_code": "135456",
  "classifier": "99",
  "signature": "モモサン"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Get Direct Debit Notification Configuration

Retrieves which direct debit email notifications the merchant has opted into.

```ts
async getDirectDebitNotificationConfiguration(
  merchantId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitNotificationConfiguration>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Notification Configuration

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitNotificationConfiguration`](../../doc/models/direct-debit-notification-configuration.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

try {
  const response = await directDebitApi.getDirectDebitNotificationConfiguration(merchantId);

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
  "notify_deadline_mailing": true,
  "notify_deadline_debit": true,
  "notify_debit_update": false
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Get Direct Debit Current Schedule

Retrieves the key dates for the debit cycle currently in progress, based on the merchant's configured cycle. Compare `merchant_bank_transfer_upload_deadline` against today to decide whether transfers can still be registered or edited this month.

```ts
async getDirectDebitCurrentSchedule(
  merchantId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitSchedule>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Current Debit Cycle

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitSchedule`](../../doc/models/direct-debit-schedule.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

try {
  const response = await directDebitApi.getDirectDebitCurrentSchedule(merchantId);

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
  "merchant_bank_account_transfer_date": "2026-03-14",
  "merchant_bank_account_registration_deadline": "2026-02-20",
  "merchant_bank_transfer_upload_deadline": "2026-03-04",
  "platform_result_registration_date": "2026-03-24",
  "platform_scheduled_payout": "2026-03-31"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# List Direct Debit Bank Accounts

Lists the consumer bank accounts registered for direct debit under this merchant.

```ts
async listDirectDebitBankAccounts(
  merchantId: string,
  limit?: number,
  cursor?: string,
  cursorDirection?: CursorDirectionQuery,
  userNumber?: string,
  bankAccountId?: string,
  bankCode?: string,
  bankName?: string,
  branchCode?: string,
  bankAccountType?: DirectDebitBankAccountType,
  bankAccountNumber?: string,
  bankAccountName?: string,
  registrationOrigin?: DirectDebitRegistrationOrigin,
  bankAccountStatus?: DirectDebitBankAccountStatus,
  from?: string,
  to?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankAccountList>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `limit` | `number \| undefined` | Query, Optional | Maximum number of resources to return in one page.<br><br>**Default**: `10`<br><br>**Constraints**: `<= 100` |
| `cursor` | `string \| undefined` | Query, Optional | Cursor pointing to the resource after which pagination should continue.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `cursorDirection` | [`CursorDirectionQuery \| undefined`](../../doc/models/cursor-direction-query.md) | Query, Optional | Pagination direction relative to the supplied cursor.<br><br>**Default**: `CursorDirectionQuery.Desc` |
| `userNumber` | `string \| undefined` | Query, Optional | Filter by the merchant's own membership number for the consumer (会員番号).<br><br>**Constraints**: *Pattern*: `^[a-zA-Z0-9]+$` |
| `bankAccountId` | `string \| undefined` | Query, Optional | Filter by a single bank account ID.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `bankCode` | `string \| undefined` | Query, Optional | Filter by the 4-digit bank code (銀行コード).<br><br>**Constraints**: *Minimum Length*: `4`, *Maximum Length*: `4`, *Pattern*: `^[0-9]{4}$` |
| `bankName` | `string \| undefined` | Query, Optional | Filter by bank name in half-width katakana (銀行名).<br><br>**Constraints**: *Maximum Length*: `15` |
| `branchCode` | `string \| undefined` | Query, Optional | Filter by the 3-digit branch code (支店コード).<br><br>**Constraints**: *Minimum Length*: `3`, *Maximum Length*: `3`, *Pattern*: `^[0-9]{3}$` |
| `bankAccountType` | [`DirectDebitBankAccountType \| undefined`](../../doc/models/direct-debit-bank-account-type.md) | Query, Optional | Filter by deposit account type (預金種類). |
| `bankAccountNumber` | `string \| undefined` | Query, Optional | Filter by the 7-digit account number (口座番号).<br><br>**Constraints**: *Minimum Length*: `7`, *Maximum Length*: `7`, *Pattern*: `^[0-9]{7}$` |
| `bankAccountName` | `string \| undefined` | Query, Optional | Filter by account holder name in half-width katakana (口座名義).<br><br>**Constraints**: *Maximum Length*: `30`, *Pattern*: `^[A-Z0-9ｱ-ﾝﾞﾟ().\- ]{1,30}$` |
| `registrationOrigin` | [`DirectDebitRegistrationOrigin \| undefined`](../../doc/models/direct-debit-registration-origin.md) | Query, Optional | Filter by where the bank account was registered from. |
| `bankAccountStatus` | [`DirectDebitBankAccountStatus \| undefined`](../../doc/models/direct-debit-bank-account-status.md) | Query, Optional | Filter by bank account status. Omit to return every status. |
| `from` | `string \| undefined` | Query, Optional | Show bank accounts created on or after this date (ISO-8601). |
| `to` | `string \| undefined` | Query, Optional | Show bank accounts created before this date (ISO-8601). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: List of Bank Accounts

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankAccountList`](../../doc/models/direct-debit-bank-account-list.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const limit = 10;

const cursor = '1098116';

const cursorDirection = CursorDirectionQuery.Asc;

const userNumber = 'SD02688328';

const bankAccountId = '1098116';

const bankCode = '0012';

const bankName = 'ﾗｸﾃﾝｷﾞﾝｺｳ';

const branchCode = '120';

const bankAccountType = DirectDebitBankAccountType.Regular;

const bankAccountNumber = '1234567';

const bankAccountName = 'ﾀﾅｶﾕﾐｺ';

const registrationOrigin = DirectDebitRegistrationOrigin.MerchantConsole;

const bankAccountStatus = DirectDebitBankAccountStatus.Active;

const from = '04/01/2026 00:00:00';

const to = '04/30/2026 23:59:59';

try {
  const response = await directDebitApi.listDirectDebitBankAccounts(
    merchantId,
    limit,
    cursor,
    cursorDirection,
    userNumber,
    bankAccountId,
    bankCode,
    bankName,
    branchCode,
    bankAccountType,
    bankAccountNumber,
    bankAccountName,
    registrationOrigin,
    bankAccountStatus,
    from,
    to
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
      "id": "1098116",
      "legacy_store_id": "1283794",
      "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
      "user_number": "SD02688328",
      "bank_code": "0012",
      "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
      "branch_code": "120",
      "bank_account_type": "regular",
      "bank_account_name": "ﾀﾅｶﾕﾐｺ",
      "bank_account_number": "1234567",
      "registration_origin": "merchant_console",
      "status": "active",
      "created_on": "2026-04-09T07:35:50.000Z",
      "updated_on": "2026-04-09T07:35:50.000Z"
    },
    {
      "id": "1098117",
      "legacy_store_id": "1283794",
      "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
      "user_number": "SD02688329",
      "bank_code": "0009",
      "bank_name": "ﾐﾂｲｽﾐﾄﾓ",
      "branch_code": "221",
      "bank_account_type": "current",
      "bank_account_name": "ｽｽﾞｷﾀﾛｳ",
      "bank_account_number": "7654321",
      "registration_origin": "anywhere",
      "status": "inactive",
      "created_on": "2026-04-10T09:12:04.000Z",
      "updated_on": "2026-04-12T11:03:41.000Z"
    }
  ],
  "has_more": false
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The request was invalid or could not be processed.  Common codes: VALIDATION_ERROR, INVALID_TOKEN_TYPE, NOT_SUPPORTED_BY_PROCESSOR. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Create Direct Debit Bank Account

Registers a consumer bank account for direct debit. The account is created and then verified against the bank, so it starts out unusable — poll its `status` until it becomes `active` (or `registration_failed`) before scheduling transfers against it.

```ts
async createDirectDebitBankAccount(
  merchantId: string,
  body: DirectDebitBankAccountCreateRequest,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankAccount>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `body` | [`DirectDebitBankAccountCreateRequest`](../../doc/models/direct-debit-bank-account-create-request.md) | Body, Required | Request payload for registering a consumer bank account. |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Account Registered

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankAccount`](../../doc/models/direct-debit-bank-account.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const body: DirectDebitBankAccountCreateRequest = {
  userNumber: 'SD02688328',
  bankCode: '0012',
  bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
  branchCode: '120',
  bankAccountType: DirectDebitBankAccountType.Regular,
  bankAccountName: 'ﾀﾅｶﾕﾐｺ',
  bankAccountNumber: '1234567',
};

try {
  const response = await directDebitApi.createDirectDebitBankAccount(
    merchantId,
    body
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
  "id": "1098116",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "registration_origin": "merchant_console",
  "status": "active",
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). One or more bank account fields failed validation. Common reasons: REQUIRED_VALUE, INVALID_FORMAT, NOT_ALLOWED_VALUE. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Get Direct Debit Bank Account

Retrieves a single registered bank account, including its current verification status.

```ts
async getDirectDebitBankAccount(
  merchantId: string,
  bankAccountId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankAccount>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankAccountId` | `string` | Template, Required | The unique identifier of the direct debit bank account.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Account

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankAccount`](../../doc/models/direct-debit-bank-account.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankAccountId = '1098116';

try {
  const response = await directDebitApi.getDirectDebitBankAccount(
    merchantId,
    bankAccountId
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
  "id": "1098116",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "registration_origin": "merchant_console",
  "status": "active",
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Update Direct Debit Bank Account

Updates a registered bank account. Changing bank details re-triggers verification with the bank. Transfers already registered keep the details they were created with.

```ts
async updateDirectDebitBankAccount(
  merchantId: string,
  bankAccountId: string,
  body: DirectDebitBankAccountUpdateRequest,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankAccount>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankAccountId` | `string` | Template, Required | The unique identifier of the direct debit bank account.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `body` | [`DirectDebitBankAccountUpdateRequest`](../../doc/models/direct-debit-bank-account-update-request.md) | Body, Required | Request payload for updating a registered bank account. |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Account Updated

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankAccount`](../../doc/models/direct-debit-bank-account.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankAccountId = '1098116';

const body: DirectDebitBankAccountUpdateRequest = {
  bankAccountName: 'ﾀﾅｶﾕﾐｺ',
};

try {
  const response = await directDebitApi.updateDirectDebitBankAccount(
    merchantId,
    bankAccountId,
    body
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
  "id": "1098116",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "registration_origin": "merchant_console",
  "status": "active",
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). One or more bank account fields failed validation. Common reasons: INVALID_FORMAT, NOT_ALLOWED_VALUE. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Deactivate Direct Debit Bank Account

Deactivates a bank account so no further transfers can be registered against it. The record is retained (status becomes `inactive`) rather than deleted, and can be re-enabled later.

```ts
async deactivateDirectDebitBankAccount(
  merchantId: string,
  bankAccountId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankAccount>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankAccountId` | `string` | Template, Required | The unique identifier of the direct debit bank account.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Account Deactivated

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankAccount`](../../doc/models/direct-debit-bank-account.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankAccountId = '1098116';

try {
  const response = await directDebitApi.deactivateDirectDebitBankAccount(
    merchantId,
    bankAccountId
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
  "id": "1098116",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "registration_origin": "merchant_console",
  "status": "inactive",
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-14T02:11:07.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Reenable Direct Debit Bank Account

Returns a deactivated bank account to `active` so transfers can be registered against it again. The account must currently be `inactive`.

```ts
async reenableDirectDebitBankAccount(
  merchantId: string,
  bankAccountId: string,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankAccount>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankAccountId` | `string` | Template, Required | The unique identifier of the direct debit bank account.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Account Re-enabled

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankAccount`](../../doc/models/direct-debit-bank-account.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankAccountId = '1098116';

const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

try {
  const response = await directDebitApi.reenableDirectDebitBankAccount(
    merchantId,
    bankAccountId,
    idempotencyKey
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
  "id": "1098116",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "registration_origin": "merchant_console",
  "status": "active",
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The bank account is not inactive. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Create Direct Debit Bank Transfer

Schedules a pull of funds from an active bank account. The transfer is queued for the merchant's next debit cycle and stays editable until that cycle's upload deadline passes.

```ts
async createDirectDebitBankTransfer(
  merchantId: string,
  bankAccountId: string,
  body: DirectDebitBankTransferCreateRequest,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankTransfer>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankAccountId` | `string` | Template, Required | The unique identifier of the direct debit bank account.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `body` | [`DirectDebitBankTransferCreateRequest`](../../doc/models/direct-debit-bank-transfer-create-request.md) | Body, Required | Request payload for scheduling a transfer, in JPY. |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Transfer Scheduled

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankTransfer`](../../doc/models/direct-debit-bank-transfer.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankAccountId = '1098116';

const body: DirectDebitBankTransferCreateRequest = {
  amount: BigInt(1000),
};

try {
  const response = await directDebitApi.createDirectDebitBankTransfer(
    merchantId,
    bankAccountId,
    body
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
  "id": "2594976",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "bank_account_id": "1098116",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "amount": 1000,
  "debit_date": "fourteen",
  "calculated_debit_date": "2026-03-14",
  "lock": "unlocked",
  "status": "awaiting",
  "error": null,
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The bank account is not active, or the amount is invalid. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# List Direct Debit Bank Transfers

Lists the direct debit transfers registered under this merchant, across all bank accounts.

```ts
async listDirectDebitBankTransfers(
  merchantId: string,
  limit?: number,
  cursor?: string,
  cursorDirection?: CursorDirectionQuery,
  bankTransferId?: string,
  bankTransferStart?: string,
  bankTransferEnd?: string,
  debitDate?: DirectDebitDebitDate,
  userNumber?: string,
  bankAccountNumber?: string,
  bankAccountName?: string,
  lockStatus?: DirectDebitBankTransferLock,
  bankTransferStatus?: DirectDebitBankTransferStatus,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankTransferList>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `limit` | `number \| undefined` | Query, Optional | Maximum number of resources to return in one page.<br><br>**Default**: `10`<br><br>**Constraints**: `<= 100` |
| `cursor` | `string \| undefined` | Query, Optional | Cursor pointing to the resource after which pagination should continue.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `cursorDirection` | [`CursorDirectionQuery \| undefined`](../../doc/models/cursor-direction-query.md) | Query, Optional | Pagination direction relative to the supplied cursor.<br><br>**Default**: `CursorDirectionQuery.Desc` |
| `bankTransferId` | `string \| undefined` | Query, Optional | Filter by a single bank transfer ID.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `bankTransferStart` | `string \| undefined` | Query, Optional | Start of the year-month range in which the transfer is scheduled to occur.<br><br>**Constraints**: *Pattern*: `^[0-9]{4}-[0-9]{2}$` |
| `bankTransferEnd` | `string \| undefined` | Query, Optional | End of the year-month range in which the transfer is scheduled to occur.<br><br>**Constraints**: *Pattern*: `^[0-9]{4}-[0-9]{2}$` |
| `debitDate` | [`DirectDebitDebitDate \| undefined`](../../doc/models/direct-debit-debit-date.md) | Query, Optional | Filter by monthly debit cycle. |
| `userNumber` | `string \| undefined` | Query, Optional | Filter by the merchant's own membership number for the consumer (会員番号).<br><br>**Constraints**: *Pattern*: `^[a-zA-Z0-9]+$` |
| `bankAccountNumber` | `string \| undefined` | Query, Optional | Filter by the 7-digit account number (口座番号).<br><br>**Constraints**: *Minimum Length*: `7`, *Maximum Length*: `7`, *Pattern*: `^[0-9]{7}$` |
| `bankAccountName` | `string \| undefined` | Query, Optional | Filter by account holder name in half-width katakana (口座名義).<br><br>**Constraints**: *Maximum Length*: `30`, *Pattern*: `^[A-Z0-9ｱ-ﾝﾞﾟ().\- ]{1,30}$` |
| `lockStatus` | [`DirectDebitBankTransferLock \| undefined`](../../doc/models/direct-debit-bank-transfer-lock.md) | Query, Optional | Filter by lock status. Omit to return both locked and unlocked transfers. |
| `bankTransferStatus` | [`DirectDebitBankTransferStatus \| undefined`](../../doc/models/direct-debit-bank-transfer-status.md) | Query, Optional | Filter by transfer status. Omit to return every status. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: List of Bank Transfers

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankTransferList`](../../doc/models/direct-debit-bank-transfer-list.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const limit = 10;

const cursor = '1098116';

const cursorDirection = CursorDirectionQuery.Asc;

const bankTransferId = '2594976';

const bankTransferStart = '2026-01';

const bankTransferEnd = '2026-03';

const debitDate = DirectDebitDebitDate.Fourteen;

const userNumber = 'SD02688328';

const bankAccountNumber = '1234567';

const bankAccountName = 'ﾀﾅｶﾕﾐｺ';

const lockStatus = DirectDebitBankTransferLock.Unlocked;

const bankTransferStatus = DirectDebitBankTransferStatus.Awaiting;

try {
  const response = await directDebitApi.listDirectDebitBankTransfers(
    merchantId,
    limit,
    cursor,
    cursorDirection,
    bankTransferId,
    bankTransferStart,
    bankTransferEnd,
    debitDate,
    userNumber,
    bankAccountNumber,
    bankAccountName,
    lockStatus,
    bankTransferStatus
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
      "id": "2594976",
      "legacy_store_id": "1283794",
      "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
      "bank_account_id": "1098116",
      "user_number": "SD02688328",
      "bank_code": "0012",
      "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
      "branch_code": "120",
      "bank_account_type": "regular",
      "bank_account_name": "ﾀﾅｶﾕﾐｺ",
      "bank_account_number": "1234567",
      "amount": 1000,
      "debit_date": "fourteen",
      "calculated_debit_date": "2026-03-14",
      "lock": "unlocked",
      "status": "awaiting",
      "error": null,
      "created_on": "2026-04-09T07:35:50.000Z",
      "updated_on": "2026-04-09T07:35:50.000Z"
    },
    {
      "id": "2594977",
      "legacy_store_id": "1283794",
      "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
      "bank_account_id": "1098117",
      "user_number": "SD02688329",
      "bank_code": "0009",
      "bank_name": "ﾐﾂｲｽﾐﾄﾓ",
      "branch_code": "221",
      "bank_account_type": "current",
      "bank_account_name": "ｽｽﾞｷﾀﾛｳ",
      "bank_account_number": "7654321",
      "amount": 1850,
      "debit_date": "twenty_seven",
      "calculated_debit_date": "2026-03-27",
      "lock": "locked",
      "status": "failed",
      "error": "insufficient_funds",
      "created_on": "2026-04-10T09:12:04.000Z",
      "updated_on": "2026-04-12T11:03:41.000Z"
    }
  ],
  "has_more": false
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The request was invalid or could not be processed.  Common codes: VALIDATION_ERROR, INVALID_TOKEN_TYPE, NOT_SUPPORTED_BY_PROCESSOR. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Get Direct Debit Bank Transfer

Retrieves a single transfer. Poll this after the cycle's result registration date to pick up the outcome and, on failure, the bank's reason.

```ts
async getDirectDebitBankTransfer(
  merchantId: string,
  bankTransferId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankTransfer>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankTransferId` | `string` | Template, Required | The unique identifier of the direct debit bank transfer.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Transfer

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankTransfer`](../../doc/models/direct-debit-bank-transfer.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankTransferId = '2594976';

try {
  const response = await directDebitApi.getDirectDebitBankTransfer(
    merchantId,
    bankTransferId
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
  "id": "2594976",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "bank_account_id": "1098116",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "amount": 1000,
  "debit_date": "fourteen",
  "calculated_debit_date": "2026-03-14",
  "lock": "unlocked",
  "status": "awaiting",
  "error": null,
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Update Direct Debit Bank Transfer

Changes a scheduled transfer's amount. Only permitted while the transfer is `unlocked` — once its cycle's upload deadline passes the amount is fixed.

```ts
async updateDirectDebitBankTransfer(
  merchantId: string,
  bankTransferId: string,
  body: DirectDebitBankTransferPatchRequest,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<DirectDebitBankTransfer>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankTransferId` | `string` | Template, Required | The unique identifier of the direct debit bank transfer.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `body` | [`DirectDebitBankTransferPatchRequest`](../../doc/models/direct-debit-bank-transfer-patch-request.md) | Body, Required | Request payload for changing the transfer amount. |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Bank Transfer Updated

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`DirectDebitBankTransfer`](../../doc/models/direct-debit-bank-transfer.md).

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankTransferId = '2594976';

const body: DirectDebitBankTransferPatchRequest = {
  amount: BigInt(1850),
};

try {
  const response = await directDebitApi.updateDirectDebitBankTransfer(
    merchantId,
    bankTransferId,
    body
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
  "id": "2594976",
  "legacy_store_id": "1283794",
  "merchant_id": "01234567-89ab-cdef-0123-456789abcdef",
  "bank_account_id": "1098116",
  "user_number": "SD02688328",
  "bank_code": "0012",
  "bank_name": "ﾗｸﾃﾝｷﾞﾝｺｳ",
  "branch_code": "120",
  "bank_account_type": "regular",
  "bank_account_name": "ﾀﾅｶﾕﾐｺ",
  "bank_account_number": "1234567",
  "amount": 1000,
  "debit_date": "fourteen",
  "calculated_debit_date": "2026-03-14",
  "lock": "unlocked",
  "status": "awaiting",
  "error": null,
  "created_on": "2026-04-09T07:35:50.000Z",
  "updated_on": "2026-04-09T07:35:50.000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The transfer is locked, or the amount is invalid. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Delete Direct Debit Bank Transfer

Cancels a scheduled transfer so it is not sent to the bank. Only permitted while the transfer is `unlocked`.

```ts
async deleteDirectDebitBankTransfer(
  merchantId: string,
  bankTransferId: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<void>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `merchantId` | `string` | Template, Required | The unique identifier of the merchant. |
| `bankTransferId` | `string` | Template, Required | The unique identifier of the direct debit bank transfer.<br><br>**Constraints**: *Pattern*: `^[0-9]+$` |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**204**: Bank Transfer Deleted. Returns no content.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance.

## Example Usage

```ts
const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

const bankTransferId = '2594976';

try {
  const response = await directDebitApi.deleteDirectDebitBankTransfer(
    merchantId,
    bankTransferId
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

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The transfer is locked and can no longer be deleted. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |

