# Stores

Store discovery and configuration endpoints for merchant contexts.

```ts
const storesApi = new StoresApi(client);
```

## Class Name

`StoresApi`

## Methods

* [List Stores](../../doc/controllers/stores.md#list-stores)
* [Get Store](../../doc/controllers/stores.md#get-store)


# List Stores

Returns stores visible to the current merchant credential. Supports cursor pagination plus `short_id` and free-text `search` filters.

```ts
async listStores(
  limit?: number,
  cursor?: string,
  cursorDirection?: CursorDirectionQuery,
  shortId?: string,
  search?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<StoreList>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `limit` | `number \| undefined` | Query, Optional | Maximum number of resources to return in one page.<br><br>**Default**: `10`<br><br>**Constraints**: `<= 100` |
| `cursor` | `string \| undefined` | Query, Optional | Cursor pointing to the resource after which pagination should continue. |
| `cursorDirection` | [`CursorDirectionQuery \| undefined`](../../doc/models/cursor-direction-query.md) | Query, Optional | Pagination direction relative to the supplied cursor.<br><br>**Default**: `CursorDirectionQuery.Desc` |
| `shortId` | `string \| undefined` | Query, Optional | Filter by short identifier. |
| `search` | `string \| undefined` | Query, Optional | Case-insensitive free-text search. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Paginated store result set.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`StoreList`](../../doc/models/store-list.md).

## Example Usage

```ts
const limit = 10;

const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

const cursorDirection = CursorDirectionQuery.Asc;

const shortId = 'st_01hxy9p8zw4d';

const search = 'tokyo';

try {
  const response = await storesApi.listStores(
    limit,
    cursor,
    cursorDirection,
    shortId,
    search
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
      "id": "11ef0000-0000-4000-8000-000000000022",
      "name": "Tokyo Store",
      "merchant_name": "Example Merchant",
      "created_on": "2026-04-09T07:35:50.000000Z"
    },
    {
      "id": "11ef0000-0000-4000-8000-000000000023",
      "name": "Osaka Store",
      "merchant_name": "Example Merchant",
      "created_on": "2026-04-10T09:12:30.000000Z"
    },
    {
      "id": "11ef0000-0000-4000-8000-000000000024",
      "name": "Online Store",
      "merchant_name": "Example Merchant",
      "created_on": "2026-04-12T14:45:05.000000Z"
    }
  ],
  "has_more": false,
  "total_hits": 3
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The request was invalid or could not be processed.  Common codes: VALIDATION_ERROR, INVALID_TOKEN_TYPE, NOT_SUPPORTED_BY_PROCESSOR. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |


# Get Store

Returns a single store plus its resolved configuration snapshot for the current merchant context.

```ts
async getStore(
  id: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Store>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `id` | `string` | Template, Required | The unique identifier of the resource. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Store resource.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`Store`](../../doc/models/store.md).

## Example Usage

```ts
const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

try {
  const response = await storesApi.getStore(id);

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
  "id": "11ef0000-0000-4000-8000-000000000022",
  "name": "Tokyo Store",
  "created_on": "2026-04-09T07:35:50.000000Z",
  "configuration": {
    "percent_fee": 3.6,
    "country": "JP",
    "language": "ja",
    "minimum_charge_amounts": [
      {
        "amount": 100,
        "currency": "JPY"
      }
    ],
    "maximum_charge_amounts": [
      {
        "amount": 100000,
        "currency": "JPY"
      }
    ],
    "user_transactions_configuration": {
      "enabled": true,
      "notify_customer": true,
      "notify_on_webhook_failure": true
    },
    "card_configuration": {
      "enabled": true,
      "debit_enabled": true,
      "prepaid_enabled": false,
      "three_ds_required": true
    },
    "online_configuration": {
      "enabled": true
    },
    "bank_transfer_configuration": {
      "enabled": true,
      "match_amount": true,
      "expiration": "P7D"
    }
  }
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 429 | Too Many Requests (429). Rate limit exceeded. Returns an empty JSON object in this spec. | `ApiError` |

