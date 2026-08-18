/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions, unindexedPrefix } from '../core.js';
import {
  CreateCustomerIdRequest,
  createCustomerIdRequestSchema,
} from '../models/createCustomerIdRequest.js';
import {
  CreateCustomerIdResponse,
  createCustomerIdResponseSchema,
} from '../models/createCustomerIdResponse.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import { Store, storeSchema } from '../models/store.js';
import { StoreList, storeListSchema } from '../models/storeList.js';
import { number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class StoresApi extends BaseApi {
  /**
   * Returns stores visible to the current merchant credential. Supports cursor pagination plus
   * `short_id` and free-text `search` filters.
   *
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @param shortId          Filter by short identifier.
   * @param search           Case-insensitive free-text search.
   * @return Response from the API call
   */
  async listStores(
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    shortId?: string,
    search?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<StoreList>> {
    const req = this.createRequest('GET', '/stores');
    const mapped = req.prepareArgs({
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
      shortId: [shortId, optional(string())],
      search: [search, optional(string())],
    });
    req.query('limit', mapped.limit, unindexedPrefix);
    req.query('cursor', mapped.cursor, unindexedPrefix);
    req.query('cursor_direction', mapped.cursorDirection, unindexedPrefix);
    req.query('short_id', mapped.shortId, unindexedPrefix);
    req.query('search', mapped.search, unindexedPrefix);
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
    return req.callAsJson(storeListSchema, requestOptions);
  }

  /**
   * Returns a single store plus its resolved configuration snapshot for the current merchant context.
   *
   * @param id The unique identifier of the resource.
   * @return Response from the API call
   */
  async getStore(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Store>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({ id: [id, string()] });
    req.appendTemplatePath`/stores/${mapped.id}`;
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
      400,
      ApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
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
    return req.callAsJson(storeSchema, requestOptions);
  }

  /**
   * Derives a deterministic, store-scoped UUID from a local customer identifier supplied by the merchant.
   * Calling this endpoint again with the same `customer_id` for the same store always returns the same
   * UUID — the operation has no side effects (nothing is persisted), so it is safe to call repeatedly
   * and does not require an `Idempotency-Key`. App Token Secret is required.
   *
   * @param storeId      The unique identifier of the store.
   * @param body         Request payload for deriving a customer ID.
   * @return Response from the API call
   */
  async createCustomerId(
    storeId: string,
    body: CreateCustomerIdRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CreateCustomerIdResponse>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      body: [body, createCustomerIdRequestSchema],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/create_customer_id`;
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
    return req.callAsJson(createCustomerIdResponseSchema, requestOptions);
  }
}
