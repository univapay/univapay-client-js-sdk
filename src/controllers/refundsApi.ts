/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, plainPrefix, RequestOptions } from '../core.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import { Refund, refundSchema } from '../models/refund.js';
import {
  RefundCreateRequest,
  refundCreateRequestSchema,
} from '../models/refundCreateRequest.js';
import { RefundList, refundListSchema } from '../models/refundList.js';
import {
  RefundUpdateRequest,
  refundUpdateRequestSchema,
} from '../models/refundUpdateRequest.js';
import { boolean, number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class RefundsApi extends BaseApi {
  /**
   * Retrieves a list of all refunds for a specific charge.
   *
   * @param storeId          The unique identifier of the store.
   * @param chargeId         The unique identifier of the charge.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @param metadata         Filter refunds by metadata content.
   * @return Response from the API call
   */
  async listRefunds(
    storeId: string,
    chargeId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    metadata?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<RefundList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
      metadata: [metadata, optional(string())],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.query('metadata', mapped.metadata, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/refunds`;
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
    return req.callAsJson(refundListSchema, requestOptions);
  }

  /**
   * Creates a refund for a successful charge. The charge must have status `successful`. Konbini and bank
   * transfer charges cannot be refunded. The refund is processed asynchronously — the initial status
   * will be `pending`.
   *
   * @param storeId         The unique identifier of the store.
   * @param chargeId        The unique identifier of the charge.
   * @param body            Request payload for creating a refund.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                      duplicate operations. We recommend a randomly generated UUID
   *                                                      (v4).
   * @return Response from the API call
   */
  async createRefund(
    storeId: string,
    chargeId: string,
    body: RefundCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      body: [body, refundCreateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/refunds`;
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
    return req.callAsJson(refundSchema, requestOptions);
  }

  /**
   * Retrieves the details of a specific refund. Supports long polling — set `polling=true` to wait until
   * the refund status changes from `pending` to a terminal state (`successful`, `failed`, or `error`).
   *
   * @param storeId  The unique identifier of the store.
   * @param chargeId The unique identifier of the charge.
   * @param id       The unique identifier of the resource.
   * @param polling  If `true`, the server holds the connection open until the refund status transitions
   *                            from `pending` to a terminal state, or until the polling timeout is reached.
   * @return Response from the API call
   */
  async getRefund(
    storeId: string,
    chargeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      id: [id, string()],
      polling: [polling, optional(boolean())],
    });
    req.query('polling', mapped.polling, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/refunds/${mapped.id}`;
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
    return req.callAsJson(refundSchema, requestOptions);
  }

  /**
   * Updates metadata, message, or reason on an existing refund. A reason change that is not allowed is
   * rejected with `INVALID_REFUND_REASON`.
   *
   * @param storeId         The unique identifier of the store.
   * @param chargeId        The unique identifier of the charge.
   * @param id              The unique identifier of the resource.
   * @param body            Request payload for updating refund metadata or reason.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                      duplicate operations. We recommend a randomly generated UUID
   *                                                      (v4).
   * @return Response from the API call
   */
  async updateRefund(
    storeId: string,
    chargeId: string,
    id: string,
    body: RefundUpdateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      id: [id, string()],
      body: [body, refundUpdateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/refunds/${mapped.id}`;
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
    return req.callAsJson(refundSchema, requestOptions);
  }
}
