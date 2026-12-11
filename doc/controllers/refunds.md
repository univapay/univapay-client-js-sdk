# Refunds

Endpoints to create and manage refunds for charges.

```ts
const refundsApi = new RefundsApi(client);
```

## Class Name

`RefundsApi`

## Methods

* [List Refunds](../../doc/controllers/refunds.md#list-refunds)
* [Create Refund](../../doc/controllers/refunds.md#create-refund)
* [Get Refund](../../doc/controllers/refunds.md#get-refund)
* [Update Refund](../../doc/controllers/refunds.md#update-refund)


# List Refunds

Retrieves a list of all refunds for a specific charge.

```ts
async listRefunds(
  storeId: string,
  chargeId: string,
  limit?: number,
  cursor?: string,
  cursorDirection?: CursorDirectionQuery,
  metadata?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<RefundList>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `storeId` | `string` | Template, Required | The unique identifier of the store. |
| `chargeId` | `string` | Template, Required | The unique identifier of the charge. |
| `limit` | `number \| undefined` | Query, Optional | Maximum number of resources to return in one page.<br><br>**Default**: `10`<br><br>**Constraints**: `<= 100` |
| `cursor` | `string \| undefined` | Query, Optional | Cursor pointing to the resource after which pagination should continue. |
| `cursorDirection` | [`CursorDirectionQuery \| undefined`](../../doc/models/cursor-direction-query.md) | Query, Optional | Pagination direction relative to the supplied cursor.<br><br>**Default**: `CursorDirectionQuery.Desc` |
| `metadata` | `string \| undefined` | Query, Optional | Filter refunds by metadata content. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: List of refunds retrieved successfully.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`RefundList`](../../doc/models/refund-list.md).

## Example Usage

```ts
const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

const limit = 10;

const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

const cursorDirection = CursorDirectionQuery.Asc;

const metadata = 'order_id: 12345';

try {
  const response = await refundsApi.listRefunds(
    storeId,
    chargeId,
    limit,
    cursor,
    cursorDirection,
    metadata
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
      "id": "b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6",
      "store_id": "76cf4a64-02bc-4cb3-9a28-74622e5928a1",
      "charge_id": "6efb4e5c-690a-40f3-a4f1-0e19c5f84e98",
      "status": "successful",
      "amount": 1000,
      "currency": "JPY",
      "amount_formatted": 1000,
      "reason": "customer_request",
      "message": "Customer returned item",
      "error": {},
      "metadata": {},
      "mode": "live",
      "created_on": "2026-04-09T07:35:50.000000Z",
      "updated_on": "2026-04-09T07:36:00.000000Z"
    },
    {
      "id": "c5e0afb0-dac4-5f87-b36e-c72f8f5932c7",
      "store_id": "76cf4a64-02bc-4cb3-9a28-74622e5928a1",
      "charge_id": "7fac5f6d-7a1b-51e4-b5f2-1f2ad6f95fa9",
      "status": "pending",
      "amount": 2500,
      "currency": "JPY",
      "amount_formatted": 2500,
      "reason": "duplicate",
      "message": "Duplicate charge",
      "error": {},
      "metadata": {
        "order_id": "ORD-1002"
      },
      "mode": "live",
      "created_on": "2026-04-10T10:00:00.000000Z",
      "updated_on": "2026-04-10T10:00:05.000000Z"
    },
    {
      "id": "d6f1bac1-ebd5-6098-c47f-d83a906043d8",
      "store_id": "76cf4a64-02bc-4cb3-9a28-74622e5928a1",
      "charge_id": "80bd6a7e-8b2c-62f5-c6a3-2a3be7a06aba",
      "status": "successful",
      "amount": 500,
      "currency": "JPY",
      "amount_formatted": 500,
      "reason": "fraud",
      "message": "Fraudulent transaction reversed",
      "error": {},
      "metadata": {},
      "mode": "live",
      "created_on": "2026-04-11T14:22:08.000000Z",
      "updated_on": "2026-04-11T14:22:20.000000Z"
    }
  ],
  "has_more": false,
  "total_hits": 3
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |


# Create Refund

Creates a refund for a successful charge. The charge must have status `successful`. Konbini and bank transfer charges cannot be refunded. The refund is processed asynchronously — the initial status will be `pending`.

```ts
async createRefund(
  storeId: string,
  chargeId: string,
  body: RefundCreateRequest,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Refund>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `storeId` | `string` | Template, Required | The unique identifier of the store. |
| `chargeId` | `string` | Template, Required | The unique identifier of the charge. |
| `body` | [`RefundCreateRequest`](../../doc/models/refund-create-request.md) | Body, Required | Request payload for creating a refund. |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**201**: Refund created successfully. Processing is asynchronous — poll or use webhooks to track completion.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`Refund`](../../doc/models/refund.md).

## Example Usage

```ts
const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

const body: RefundCreateRequest = {
  amount: 1000,
  currency: 'JPY',
  reason: RefundReasonRequest.CustomerRequest,
};

const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

try {
  const response = await refundsApi.createRefund(
    storeId,
    chargeId,
    body,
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
  "id": "b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6",
  "store_id": "76cf4a64-02bc-4cb3-9a28-74622e5928a1",
  "charge_id": "6efb4e5c-690a-40f3-a4f1-0e19c5f84e98",
  "status": "pending",
  "amount": 1000,
  "currency": "JPY",
  "amount_formatted": 1000,
  "reason": "customer_request",
  "message": "Customer returned item",
  "error": null,
  "metadata": {},
  "mode": "live",
  "created_on": "2026-04-09T07:35:50.000000Z",
  "updated_on": "2026-04-09T07:35:50.000000Z"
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


# Get Refund

Retrieves the details of a specific refund. Supports long polling — set `polling=true` to wait until the refund status changes from `pending` to a terminal state (`successful`, `failed`, or `error`).

```ts
async getRefund(
  storeId: string,
  chargeId: string,
  id: string,
  polling?: boolean,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Refund>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `storeId` | `string` | Template, Required | The unique identifier of the store. |
| `chargeId` | `string` | Template, Required | The unique identifier of the charge. |
| `id` | `string` | Template, Required | The unique identifier of the resource. |
| `polling` | `boolean \| undefined` | Query, Optional | If `true`, the server holds the connection open until the refund status transitions from `pending` to a terminal state, or until the polling timeout is reached. |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Refund details retrieved successfully.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`Refund`](../../doc/models/refund.md).

## Example Usage

```ts
const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

const polling = true;

try {
  const response = await refundsApi.getRefund(
    storeId,
    chargeId,
    id,
    polling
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
  "id": "b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6",
  "store_id": "76cf4a64-02bc-4cb3-9a28-74622e5928a1",
  "charge_id": "6efb4e5c-690a-40f3-a4f1-0e19c5f84e98",
  "status": "successful",
  "amount": 1000,
  "currency": "JPY",
  "amount_formatted": 1000,
  "reason": "customer_request",
  "message": "Customer returned item",
  "error": null,
  "metadata": {},
  "mode": "live",
  "created_on": "2026-04-09T07:35:50.000000Z",
  "updated_on": "2026-04-09T07:36:00.000000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |


# Update Refund

Updates metadata, message, or reason on an existing refund. A reason change that is not allowed is rejected with `INVALID_REFUND_REASON`.

```ts
async updateRefund(
  storeId: string,
  chargeId: string,
  id: string,
  body: RefundUpdateRequest,
  idempotencyKey?: string,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Refund>>
```

## Authentication

This endpoint requires [JWT_TOKEN](../../doc/auth/oauth-2-bearer-token.md)

## Parameters

| Parameter | Type | Tags | Description |
|  --- | --- | --- | --- |
| `storeId` | `string` | Template, Required | The unique identifier of the store. |
| `chargeId` | `string` | Template, Required | The unique identifier of the charge. |
| `id` | `string` | Template, Required | The unique identifier of the resource. |
| `body` | [`RefundUpdateRequest`](../../doc/models/refund-update-request.md) | Body, Required | Request payload for updating refund metadata or reason. |
| `idempotencyKey` | `string \| undefined` | Header, Optional | An optional idempotency key to prevent double charges and duplicate operations. We recommend a randomly generated UUID (v4). |
| `requestOptions` | `RequestOptions \| undefined` | Optional | Pass additional request options. |

## Response Type

**200**: Refund updated successfully.

This method returns an [`ApiResponse`](../../doc/api-response.md) instance. The `result` property of this instance returns the response data which is of type [`Refund`](../../doc/models/refund.md).

## Example Usage

```ts
const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

const body: RefundUpdateRequest = {
  metadata: {
    orderId: '12345',
  },
  message: 'Updated reason note',
};

const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

try {
  const response = await refundsApi.updateRefund(
    storeId,
    chargeId,
    id,
    body,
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
  "id": "b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6",
  "store_id": "76cf4a64-02bc-4cb3-9a28-74622e5928a1",
  "charge_id": "6efb4e5c-690a-40f3-a4f1-0e19c5f84e98",
  "status": "successful",
  "amount": 1000,
  "currency": "JPY",
  "amount_formatted": 1000,
  "reason": "customer_request",
  "message": "Updated reason note",
  "error": null,
  "metadata": {
    "order_id": "12345"
  },
  "mode": "live",
  "created_on": "2026-04-09T07:35:50.000000Z",
  "updated_on": "2026-04-09T08:00:00.000000Z"
}
```

## Errors

| HTTP Status Code | Error Description | Exception Class |
|  --- | --- | --- |
| 400 | Bad Request (400). The request was invalid or could not be processed.  Common codes: VALIDATION_ERROR, INVALID_TOKEN_TYPE, NOT_SUPPORTED_BY_PROCESSOR. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 401 | Unauthorized (401). Authentication failed.  Common codes: AUTH_HEADER_MISSING, INVALID_APP_TOKEN, INVALID_CREDENTIALS. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 403 | Forbidden (403). The request is understood, but access is refused.  This occurs if permissions are insufficient or if a security lock is triggered. | [`ExternalApiError`](../../doc/models/external-api-error.md) |
| 404 | Not Found (404). The requested resource (e.g., Store ID or Token ID) does not exist. | [`ExternalApiError`](../../doc/models/external-api-error.md) |

