/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions, unindexedPrefix } from '../core.js';
import {
  TransactionToken,
  transactionTokenSchema,
} from '../models/containers/transactionToken.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import {
  EnableTokenThreeDsRequest,
  enableTokenThreeDsRequestSchema,
} from '../models/enableTokenThreeDsRequest.js';
import { ModeQuery, modeQuerySchema } from '../models/modeQuery.js';
import {
  ThreeDsIssuerToken,
  threeDsIssuerTokenSchema,
} from '../models/threeDsIssuerToken.js';
import {
  TransactionTokenActiveFilter,
  transactionTokenActiveFilterSchema,
} from '../models/transactionTokenActiveFilter.js';
import {
  TransactionTokenCreateRequest,
  transactionTokenCreateRequestSchema,
} from '../models/transactionTokenCreateRequest.js';
import {
  TransactionTokenList,
  transactionTokenListSchema,
} from '../models/transactionTokenList.js';
import {
  TransactionTokenListType,
  transactionTokenListTypeSchema,
} from '../models/transactionTokenListType.js';
import {
  TransactionTokenUpdateRequest,
  transactionTokenUpdateRequestSchema,
} from '../models/transactionTokenUpdateRequest.js';
import { boolean, number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class TransactionTokensApi extends BaseApi {
  /**
   * Exchange raw payment data for a secure token. **PCI DSS Compliance Required** if sending raw card
   * numbers.
   *
   * @param body            Request payload for creating a transaction token.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                charges and duplicate operations. We recommend a
   *                                                                randomly generated UUID (v4).
   * @return Response from the API call
   */
  async createTransactionToken(
    body: TransactionTokenCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    const req = this.createRequest('POST', '/tokens');
    const mapped = req.prepareArgs({
      body: [body, transactionTokenCreateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenSchema, requestOptions);
  }

  /**
   * Lists all transaction tokens across all stores.
   *
   * @param search           Case-insensitive free-text search.
   * @param customerId       Filter by customer ID.
   * @param type             Filter by token type. `one_time` tokens are excluded from
   *                                                         listings and cannot be filtered on; filtering to
   *                                                         `recurring` requires the App Token Secret.
   * @param mode             Filter by environment mode.
   * @param active           Filter recurring tokens by whether they are still active.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination
   *                                                         should continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listAllTransactionTokens(
    search?: string,
    customerId?: string,
    type?: TransactionTokenListType,
    mode?: ModeQuery,
    active?: TransactionTokenActiveFilter,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionTokenList>> {
    const req = this.createRequest('GET', '/tokens');
    const mapped = req.prepareArgs({
      search: [search, optional(string())],
      customerId: [customerId, optional(string())],
      type: [type, optional(transactionTokenListTypeSchema)],
      mode: [mode, optional(modeQuerySchema)],
      active: [active, optional(transactionTokenActiveFilterSchema)],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('search', mapped.search, unindexedPrefix);
    req.query('customer_id', mapped.customerId, unindexedPrefix);
    req.query('type', mapped.type, unindexedPrefix);
    req.query('mode', mapped.mode, unindexedPrefix);
    req.query('active', mapped.active, unindexedPrefix);
    req.query('limit', mapped.limit, unindexedPrefix);
    req.query('cursor', mapped.cursor, unindexedPrefix);
    req.query('cursor_direction', mapped.cursorDirection, unindexedPrefix);
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenListSchema, requestOptions);
  }

  /**
   * Lists all transaction tokens for a specific store.
   *
   * @param storeId          The unique identifier of the store.
   * @param search           Case-insensitive free-text search.
   * @param customerId       Filter by customer ID.
   * @param type             Filter by token type. `one_time` tokens are excluded from
   *                                                         listings and cannot be filtered on; filtering to
   *                                                         `recurring` requires the App Token Secret.
   * @param mode             Filter by environment mode.
   * @param active           Filter recurring tokens by whether they are still active.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination
   *                                                         should continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listStoreTransactionTokens(
    storeId: string,
    search?: string,
    customerId?: string,
    type?: TransactionTokenListType,
    mode?: ModeQuery,
    active?: TransactionTokenActiveFilter,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionTokenList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      search: [search, optional(string())],
      customerId: [customerId, optional(string())],
      type: [type, optional(transactionTokenListTypeSchema)],
      mode: [mode, optional(modeQuerySchema)],
      active: [active, optional(transactionTokenActiveFilterSchema)],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('search', mapped.search, unindexedPrefix);
    req.query('customer_id', mapped.customerId, unindexedPrefix);
    req.query('type', mapped.type, unindexedPrefix);
    req.query('mode', mapped.mode, unindexedPrefix);
    req.query('active', mapped.active, unindexedPrefix);
    req.query('limit', mapped.limit, unindexedPrefix);
    req.query('cursor', mapped.cursor, unindexedPrefix);
    req.query('cursor_direction', mapped.cursorDirection, unindexedPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenListSchema, requestOptions);
  }

  /**
   * Retrieves the details of an existing transaction token.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @param polling If set to true, instructs the API to internally poll the token's 3DS or CVV
   *                           authorization sub-status until it transitions to another status, or until the ~3 second
   *                           server-side timeout is reached.
   * @return Response from the API call
   */
  async getTransactionToken(
    storeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      polling: [polling, optional(boolean())],
    });
    req.query('polling', mapped.polling, unindexedPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens/${mapped.id}`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenSchema, requestOptions);
  }

  /**
   * ⚠️ **LEGACY WARNING: Discouraged Operation**
   * While it is technically possible to update a transaction token, this practice is highly discouraged
   * and is maintained solely for legacy reasons.
   * **Updating raw card details requires your server environment to be fully PCI DSS compliant.**
   * **Recommended Approach:** Instead of updating an existing token, it is best practice to create an
   * entirely new transaction token using Univapay's frontend integrations (**Link Form**, **Widget**, or
   * **Inline Form**). This allows Univapay to securely handle the customer's payment data without it
   * ever touching your servers.
   * --- **Legacy Usage:** Updates CVV, Address, Email, or Card Details.  *Note: If updating only the CVV
   * to resolve a `RECURRING_USAGE_REQUIRES_CVV` error, the application token secret is not required.*
   *
   * @param storeId         The unique identifier of the store.
   * @param id              The unique identifier of the resource.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                charges and duplicate operations. We recommend a
   *                                                                randomly generated UUID (v4).
   * @param body            Request payload for updating a transaction token.
   * @return Response from the API call
   */
  async updateTransactionToken(
    storeId: string,
    id: string,
    idempotencyKey?: string,
    body?: TransactionTokenUpdateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(transactionTokenUpdateRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens/${mapped.id}`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenSchema, requestOptions);
  }

  /**
   * Deletes a specific transaction token.
   * ⚠️ **WARNING: Breaks Linked Subscriptions**
   * Please note that deleting a transaction token will immediately prevent any linked recurring charges
   * or subscriptions from being processed. Proceed with caution.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async deleteTransactionToken(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<void>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens/${mapped.id}`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.call(requestOptions);
  }

  /**
   * Enables 3-D Secure on an existing `recurring` transaction token that was created without it. Only
   * applies to `recurring` tokens; returns an error if 3DS is already enabled. After calling this
   * endpoint, poll the token until `data.three_ds.status` becomes `awaiting`, then use the token 3DS
   * issuer token endpoint to complete authentication.
   *
   * @param storeId         The unique identifier of the store.
   * @param id              The unique identifier of the resource.
   * @param idempotencyKey  An optional idempotency key to prevent double charges
   *                                                            and duplicate operations. We recommend a randomly
   *                                                            generated UUID (v4).
   * @param body            Optional request payload. Omit entirely, or omit
   *                                                            `redirect_endpoint`, if no redirect is needed.
   * @return Response from the API call
   */
  async enableTokenThreeDs(
    storeId: string,
    id: string,
    idempotencyKey?: string,
    body?: EnableTokenThreeDsRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(enableTokenThreeDsRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens/${mapped.id}/three_ds`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenSchema, requestOptions);
  }

  /**
   * Disables 3-D Secure on an existing `recurring` transaction token. Only applies to `recurring` tokens.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async disableTokenThreeDs(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens/${mapped.id}/three_ds`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(transactionTokenSchema, requestOptions);
  }

  /**
   * Retrieves the information required to execute 3-D Secure authentication when creating a recurring
   * transaction token.
   * **⚠️ Important Notes:** 1. **PCI DSS Compliance:** This endpoint is only available to PCI DSS
   * compliant merchants who are authorized to send raw card data directly via the API to create tokens.
   * 2. **Target Tokens:** This only applies to tokens where `type` is `recurring`. For `one_time` or
   * `subscription` tokens, 3-D Secure is requested during charge creation, not token creation. 3.
   * **Execution Flow:**
   * - After creating the token, poll the token object until `data.three_ds.status` becomes `awaiting`.
   * - Once `awaiting`, use this endpoint to fetch the issuer token details.
   * - Format the returned `payload` according to the `content_type` (e.g., URL-encoded) and execute
   * an `http_post` request from the consumer's browser to the `issuer_token` URL.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async getTokenThreeDsIssuerToken(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ThreeDsIssuerToken>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/tokens/${mapped.id}/three_ds/issuer_token`;
    req.throwOn(
      400,
      ExternalApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ExternalApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      500,
      ApiError,
      true,
      'HTTP 500 Server Error: {$response.body#/code}'
    );
    req.throwOn(
      503,
      ApiError,
      true,
      'HTTP 503 Unavailable: {$response.body#/code}'
    );
    req.throwOn(
      504,
      ApiError,
      true,
      'HTTP 504 Timeout: {$response.body#/code}'
    );
    req.defaultToError(ApiError, 'HTTP {$statusCode}: {$response.body#/code}');
    req.authenticate([{ jwtToken: true }]);
    return req.callAsJson(threeDsIssuerTokenSchema, requestOptions);
  }
}
