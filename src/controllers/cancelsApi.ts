/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions, unindexedPrefix } from '../core.js';
import { Cancel, cancelSchema } from '../models/cancel.js';
import {
  CancelCreateRequest,
  cancelCreateRequestSchema,
} from '../models/cancelCreateRequest.js';
import { CancelList, cancelListSchema } from '../models/cancelList.js';
import {
  CancelUpdateRequest,
  cancelUpdateRequestSchema,
} from '../models/cancelUpdateRequest.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import { boolean, number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class CancelsApi extends BaseApi {
  /**
   * Returns a paginated list of cancels for the specified charge.
   *
   * @param storeId          The unique identifier of the store.
   * @param chargeId         The unique identifier of the charge.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listCancels(
    storeId: string,
    chargeId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CancelList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('limit', mapped.limit, unindexedPrefix);
    req.query('cursor', mapped.cursor, unindexedPrefix);
    req.query('cursor_direction', mapped.cursorDirection, unindexedPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/cancels`;
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      400,
      ApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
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
    return req.callAsJson(cancelListSchema, requestOptions);
  }

  /**
   * Creates a new cancellation request for a charge. The charge must be in a cancellable state. Bank
   * transfer and konbini charges that have already been paid cannot be cancelled
   *
   * @param storeId         The unique identifier of the store.
   * @param chargeId        The unique identifier of the charge.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                      duplicate operations. We recommend a randomly generated UUID
   *                                                      (v4).
   * @param body            Optional metadata payload for creating a cancel.
   * @return Response from the API call
   */
  async createCancel(
    storeId: string,
    chargeId: string,
    idempotencyKey?: string,
    body?: CancelCreateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(cancelCreateRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/cancels`;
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
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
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
    return req.callAsJson(cancelSchema, requestOptions);
  }

  /**
   * Retrieves a specific cancel by ID. Supports long-polling by appending `?polling=true` to wait for a
   * status change (up to the server timeout). Requires a secret-bearing token.
   *
   * @param storeId  The unique identifier of the store.
   * @param chargeId The unique identifier of the charge.
   * @param id       The unique identifier of the resource.
   * @param polling  If `true`, the server holds the connection open until the cancel status changes or the
   *                            polling timeout is reached.
   * @return Response from the API call
   */
  async getCancel(
    storeId: string,
    chargeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      id: [id, string()],
      polling: [polling, optional(boolean())],
    });
    req.query('polling', mapped.polling, unindexedPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/cancels/${mapped.id}`;
    req.throwOn(
      401,
      ExternalApiError,
      true,
      'HTTP 401 Unauthorized: {$response.body#/code}'
    );
    req.throwOn(
      404,
      ExternalApiError,
      true,
      'HTTP 404 Not Found: {$response.body#/code}'
    );
    req.throwOn(
      400,
      ApiError,
      true,
      'HTTP 400 Bad Request: {$response.body#/code}'
    );
    req.throwOn(
      403,
      ApiError,
      true,
      'HTTP 403 Forbidden: {$response.body#/code}'
    );
    req.throwOn(
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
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
    return req.callAsJson(cancelSchema, requestOptions);
  }

  /**
   * Updates metadata on an existing cancel. Requires a secret-bearing token.
   *
   * @param storeId         The unique identifier of the store.
   * @param chargeId        The unique identifier of the charge.
   * @param id              The unique identifier of the resource.
   * @param body            Request payload for updating cancel metadata.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                      duplicate operations. We recommend a randomly generated UUID
   *                                                      (v4).
   * @return Response from the API call
   */
  async updateCancel(
    storeId: string,
    chargeId: string,
    id: string,
    body: CancelUpdateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      id: [id, string()],
      body: [body, cancelUpdateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/cancels/${mapped.id}`;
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
      409,
      ApiError,
      true,
      'HTTP 409 Conflict: {$response.body#/code}'
    );
    req.throwOn(
      429,
      ApiError,
      true,
      'HTTP 429 Rate Limited: {$response.body#/code}'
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
    return req.callAsJson(cancelSchema, requestOptions);
  }
}
