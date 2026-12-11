/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, plainPrefix, RequestOptions } from '../core.js';
import {
  BankTransferLedgerList,
  bankTransferLedgerListSchema,
} from '../models/bankTransferLedgerList.js';
import { Charge, chargeSchema } from '../models/charge.js';
import {
  ChargeCaptureRequest,
  chargeCaptureRequestSchema,
} from '../models/chargeCaptureRequest.js';
import {
  ChargeCreateRequest,
  chargeCreateRequestSchema,
} from '../models/chargeCreateRequest.js';
import { ChargeList, chargeListSchema } from '../models/chargeList.js';
import {
  ChargeUpdateRequest,
  chargeUpdateRequestSchema,
} from '../models/chargeUpdateRequest.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import {
  CustomsDeclarationCreateRequest,
  customsDeclarationCreateRequestSchema,
} from '../models/customsDeclarationCreateRequest.js';
import {
  CustomsDeclarationPatchRequest,
  customsDeclarationPatchRequestSchema,
} from '../models/customsDeclarationPatchRequest.js';
import {
  CustomsDeclarationWebhookData,
  customsDeclarationWebhookDataSchema,
} from '../models/customsDeclarationWebhookData.js';
import { IssuerToken, issuerTokenSchema } from '../models/issuerToken.js';
import { ModeQuery, modeQuerySchema } from '../models/modeQuery.js';
import {
  ThreeDsIssuerToken,
  threeDsIssuerTokenSchema,
} from '../models/threeDsIssuerToken.js';
import { boolean, number, optional, string, unknown } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class ChargesApi extends BaseApi {
  /**
   * Creates a charge on a payment instrument (e.g. transaction token).
   *
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                      duplicate operations. We recommend a randomly generated UUID
   *                                                      (v4).
   * @param body            Request payload for creating a charge.
   * @return Response from the API call
   */
  async createCharge(
    idempotencyKey?: string,
    body?: ChargeCreateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    const req = this.createRequest('POST', '/charges');
    const mapped = req.prepareArgs({
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(chargeCreateRequestSchema)],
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
    return req.callAsJson(chargeSchema, requestOptions);
  }

  /**
   * Lists all charges across all stores for the authenticated user.
   *
   * @param limit                Maximum number of resources to return in one page.
   * @param cursor               Cursor pointing to the resource after which pagination should
   *                                                     continue.
   * @param cursorDirection      Pagination direction relative to the supplied cursor.
   * @param lastFour             Filter by the last 4 digits of the card.  **Note:** If
   *                                                     specified, `name`, `exp_month`, and `exp_year` must also be
   *                                                     included.
   * @param name                 Filter by cardholder name.  **Note:** If specified,
   *                                                     `last_four`, `exp_month`, and `exp_year` must also be included.
   * @param expMonth             Filter by expiration month.  **Note:** If specified,
   *                                                     `last_four`, `name`, and `exp_year` must also be included.
   * @param expYear              Filter by expiration year.  **Note:** If specified,
   *                                                     `last_four`, `name`, and `exp_month` must also be included.
   * @param from                 Show charges created on or after this date (ISO-8601).
   * @param to                   Show charges created before this date (ISO-8601).
   * @param email                Filter by email address.
   * @param phone                Filter by phone number.
   * @param amountFrom           Show charges with an amount greater than or equal to this
   *                                                     value.
   * @param amountTo             Show charges with an amount strictly less than this value.
   * @param currency             Filter by currency (ISO-4217).
   * @param mode                 Filter by environment mode.
   * @param metadata             Filter by metadata.
   * @param transactionTokenId   Filter by transaction token ID.
   * @return Response from the API call
   */
  async listAllCharges(
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    lastFour?: string,
    name?: string,
    expMonth?: number,
    expYear?: number,
    from?: string,
    to?: string,
    email?: string,
    phone?: string,
    amountFrom?: number,
    amountTo?: number,
    currency?: string,
    mode?: ModeQuery,
    metadata?: string,
    transactionTokenId?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ChargeList>> {
    const req = this.createRequest('GET', '/charges');
    const mapped = req.prepareArgs({
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
      lastFour: [lastFour, optional(string())],
      name: [name, optional(string())],
      expMonth: [expMonth, optional(number())],
      expYear: [expYear, optional(number())],
      from: [from, optional(string())],
      to: [to, optional(string())],
      email: [email, optional(string())],
      phone: [phone, optional(string())],
      amountFrom: [amountFrom, optional(number())],
      amountTo: [amountTo, optional(number())],
      currency: [currency, optional(string())],
      mode: [mode, optional(modeQuerySchema)],
      metadata: [metadata, optional(string())],
      transactionTokenId: [transactionTokenId, optional(string())],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.query('last_four', mapped.lastFour, plainPrefix);
    req.query('name', mapped.name, plainPrefix);
    req.query('exp_month', mapped.expMonth, plainPrefix);
    req.query('exp_year', mapped.expYear, plainPrefix);
    req.query('from', mapped.from, plainPrefix);
    req.query('to', mapped.to, plainPrefix);
    req.query('email', mapped.email, plainPrefix);
    req.query('phone', mapped.phone, plainPrefix);
    req.query('amount_from', mapped.amountFrom, plainPrefix);
    req.query('amount_to', mapped.amountTo, plainPrefix);
    req.query('currency', mapped.currency, plainPrefix);
    req.query('mode', mapped.mode, plainPrefix);
    req.query('metadata', mapped.metadata, plainPrefix);
    req.query('transaction_token_id', mapped.transactionTokenId, plainPrefix);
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
    return req.callAsJson(chargeListSchema, requestOptions);
  }

  /**
   * Lists all charges for a specific store.
   *
   * @param storeId              The unique identifier of the store.
   * @param limit                Maximum number of resources to return in one page.
   * @param cursor               Cursor pointing to the resource after which pagination should
   *                                                     continue.
   * @param cursorDirection      Pagination direction relative to the supplied cursor.
   * @param lastFour             Filter by the last 4 digits of the card.  **Note:** If
   *                                                     specified, `name`, `exp_month`, and `exp_year` must also be
   *                                                     included.
   * @param name                 Filter by cardholder name.  **Note:** If specified,
   *                                                     `last_four`, `exp_month`, and `exp_year` must also be included.
   * @param expMonth             Filter by expiration month.  **Note:** If specified,
   *                                                     `last_four`, `name`, and `exp_year` must also be included.
   * @param expYear              Filter by expiration year.  **Note:** If specified,
   *                                                     `last_four`, `name`, and `exp_month` must also be included.
   * @param from                 Show charges created on or after this date (ISO-8601).
   * @param to                   Show charges created before this date (ISO-8601).
   * @param email                Filter by email address.
   * @param phone                Filter by phone number.
   * @param amountFrom           Show charges with an amount greater than or equal to this
   *                                                     value.
   * @param amountTo             Show charges with an amount strictly less than this value.
   * @param currency             Filter by currency (ISO-4217).
   * @param mode                 Filter by environment mode.
   * @param metadata             Filter by metadata.
   * @param transactionTokenId   Filter by transaction token ID.
   * @return Response from the API call
   */
  async listStoreCharges(
    storeId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    lastFour?: string,
    name?: string,
    expMonth?: number,
    expYear?: number,
    from?: string,
    to?: string,
    email?: string,
    phone?: string,
    amountFrom?: number,
    amountTo?: number,
    currency?: string,
    mode?: ModeQuery,
    metadata?: string,
    transactionTokenId?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ChargeList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
      lastFour: [lastFour, optional(string())],
      name: [name, optional(string())],
      expMonth: [expMonth, optional(number())],
      expYear: [expYear, optional(number())],
      from: [from, optional(string())],
      to: [to, optional(string())],
      email: [email, optional(string())],
      phone: [phone, optional(string())],
      amountFrom: [amountFrom, optional(number())],
      amountTo: [amountTo, optional(number())],
      currency: [currency, optional(string())],
      mode: [mode, optional(modeQuerySchema)],
      metadata: [metadata, optional(string())],
      transactionTokenId: [transactionTokenId, optional(string())],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.query('last_four', mapped.lastFour, plainPrefix);
    req.query('name', mapped.name, plainPrefix);
    req.query('exp_month', mapped.expMonth, plainPrefix);
    req.query('exp_year', mapped.expYear, plainPrefix);
    req.query('from', mapped.from, plainPrefix);
    req.query('to', mapped.to, plainPrefix);
    req.query('email', mapped.email, plainPrefix);
    req.query('phone', mapped.phone, plainPrefix);
    req.query('amount_from', mapped.amountFrom, plainPrefix);
    req.query('amount_to', mapped.amountTo, plainPrefix);
    req.query('currency', mapped.currency, plainPrefix);
    req.query('mode', mapped.mode, plainPrefix);
    req.query('metadata', mapped.metadata, plainPrefix);
    req.query('transaction_token_id', mapped.transactionTokenId, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges`;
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
    return req.callAsJson(chargeListSchema, requestOptions);
  }

  /**
   * Retrieves the details of an existing charge.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @param polling If set to true, instructs the API to internally poll the charge status  until it
   *                           changes from 'pending' (the initial status) to another status.
   * @return Response from the API call
   */
  async getCharge(
    storeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      polling: [polling, optional(boolean())],
    });
    req.query('polling', mapped.polling, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.id}`;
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
    return req.callAsJson(chargeSchema, requestOptions);
  }

  /**
   * Use this request to add or modify arbitrary metadata on an existing charge.
   *
   * @param storeId         The unique identifier of the store.
   * @param id              The unique identifier of the resource.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                      duplicate operations. We recommend a randomly generated UUID
   *                                                      (v4).
   * @param body            Request payload for updating charge metadata.
   * @return Response from the API call
   */
  async updateCharge(
    storeId: string,
    id: string,
    idempotencyKey?: string,
    body?: ChargeUpdateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(chargeUpdateRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.id}`;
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
    return req.callAsJson(chargeSchema, requestOptions);
  }

  /**
   * Captures a previously authorized charge (where `capture` was set to false during creation).  The
   * capture amount must be less than or equal to the authorized amount, and the currency must match. The
   * request body — and both of its fields — is optional: if omitted entirely, the full outstanding
   * authorized amount (in the originally requested currency) is captured. Partial capture (an amount
   * lower than the authorized amount) is available only where it is enabled; otherwise the request is
   * rejected with `PARTIAL_CAPTURE_NOT_ALLOWED` on the `amount` field. Bank transfer charges always
   * allow it.
   *
   * @param storeId         The unique identifier of the store.
   * @param id              The unique identifier of the resource.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and
   *                                                       duplicate operations. We recommend a randomly generated UUID
   *                                                       (v4).
   * @param body            Optional request payload for capturing an authorized charge.
   *                                                       Omit entirely to capture the full outstanding authorized
   *                                                       amount.
   * @return Response from the API call
   */
  async captureCharge(
    storeId: string,
    id: string,
    idempotencyKey?: string,
    body?: ChargeCaptureRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<unknown | undefined>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(chargeCaptureRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.id}/capture`;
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
    return req.callAsJson(optional(unknown()), requestOptions);
  }

  /**
   * Retrieves the necessary payment execution URL (for online payments) or bank account details (for
   * bank transfers).
   * **⚠️ Prerequisite:** The charge `status` must be `awaiting` before requesting the issuer token.  If
   * requested while the charge is in any other status, an error will be returned.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async getChargeIssuerToken(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<IssuerToken>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.id}/issuer_token`;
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
    return req.callAsJson(issuerTokenSchema, requestOptions);
  }

  /**
   * Retrieves the 3-D Secure issuer token details required to authenticate a card charge.
   * **⚠️ Prerequisites:** 1. The charge must be created with `three_ds.mode` set to `normal` or `force`.
   * 2. You must poll the charge until its `status` becomes `awaiting` before making this request.
   * **Execution Flow:** Once retrieved, the client (browser) must execute an `http_post` request to the
   * `issuer_token` URL.  The `payload` object must be formatted according to the `content_type` (e.g.,
   * URL-encoded) and sent in the body. You can execute this via a redirect or inside an iframe. If using
   * an iframe, continue polling the charge status  in the background until it reaches `successful`,
   * `failed`, or `error`.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async getChargeThreeDsIssuerToken(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ThreeDsIssuerToken>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.id}/three_ds/issuer_token`;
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

  /**
   * Retrieves bank transfer ledger entries associated with a charge. This is an optional reconciliation
   * endpoint — not part of the required create-charge-and-poll flow.
   * **⚠️ Requires a merchant-level application token**, unlike the rest of the bank transfer flow. A
   * store application token (`Bearer {secret}.{jwt}` scoped to a `store_id`) is not sufficient here,
   * even though the path is store-scoped.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async listBankTransferLedgers(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<BankTransferLedgerList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.id}/bank_transfer_ledgers`;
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
    return req.callAsJson(bankTransferLedgerListSchema, requestOptions);
  }

  /**
   * Creates a customs declaration for a successful charge. Backend only accepts this request for WeChat
   * Online and WeChat MPM charges. If a declaration already exists and is no longer pending, the backend
   * updates its identity fields and restarts processing instead of creating a new record.
   *
   * @param storeId         The unique identifier of the store.
   * @param chargeId        The unique identifier of the charge.
   * @param body            Request payload for creating a customs
   *                                                                  declaration.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                  charges and duplicate operations. We recommend a
   *                                                                  randomly generated UUID (v4).
   * @return Response from the API call
   */
  async createCustomsDeclaration(
    storeId: string,
    chargeId: string,
    body: CustomsDeclarationCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CustomsDeclarationWebhookData>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      body: [body, customsDeclarationCreateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/customs`;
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
    return req.callAsJson(customsDeclarationWebhookDataSchema, requestOptions);
  }

  /**
   * Retrieves a customs declaration for a charge. Supports long polling when `polling=true`, returning
   * once the declaration leaves its current state or the polling timeout is reached.
   *
   * @param storeId  The unique identifier of the store.
   * @param chargeId The unique identifier of the charge.
   * @param id       The unique identifier of the customs declaration.
   * @param polling  Hold the request open while waiting for a status change.
   * @return Response from the API call
   */
  async getCustomsDeclaration(
    storeId: string,
    chargeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CustomsDeclarationWebhookData>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      id: [id, string()],
      polling: [polling, optional(boolean())],
    });
    req.query('polling', mapped.polling, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/customs/${mapped.id}`;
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
    return req.callAsJson(customsDeclarationWebhookDataSchema, requestOptions);
  }

  /**
   * Updates a customs declaration and requeues processing. Backend patching preserves the original
   * `customs`, `certificate_id`, and `certificate_name` values and only accepts a new
   * `merchant_customs_no`. Pending declarations cannot be patched.
   *
   * @param storeId         The unique identifier of the store.
   * @param chargeId        The unique identifier of the charge.
   * @param id              The unique identifier of the customs declaration.
   * @param body            Request payload for patching a customs
   *                                                                 declaration.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                 charges and duplicate operations. We recommend a
   *                                                                 randomly generated UUID (v4).
   * @return Response from the API call
   */
  async patchCustomsDeclaration(
    storeId: string,
    chargeId: string,
    id: string,
    body: CustomsDeclarationPatchRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CustomsDeclarationWebhookData>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      chargeId: [chargeId, string()],
      id: [id, string()],
      body: [body, customsDeclarationPatchRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/charges/${mapped.chargeId}/customs/${mapped.id}`;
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
    return req.callAsJson(customsDeclarationWebhookDataSchema, requestOptions);
  }
}
