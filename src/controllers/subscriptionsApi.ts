/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, plainPrefix, RequestOptions } from '../core.js';
import { Charge, chargeSchema } from '../models/charge.js';
import { ChargeList, chargeListSchema } from '../models/chargeList.js';
import { ChargeMode, chargeModeSchema } from '../models/chargeMode.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import { Subscription, subscriptionSchema } from '../models/subscription.js';
import {
  SubscriptionCreateRequest,
  subscriptionCreateRequestSchema,
} from '../models/subscriptionCreateRequest.js';
import {
  SubscriptionList,
  subscriptionListSchema,
} from '../models/subscriptionList.js';
import {
  SubscriptionPatchPaymentRequest,
  subscriptionPatchPaymentRequestSchema,
} from '../models/subscriptionPatchPaymentRequest.js';
import {
  SubscriptionPatchTokenRequest,
  subscriptionPatchTokenRequestSchema,
} from '../models/subscriptionPatchTokenRequest.js';
import {
  SubscriptionPayment,
  subscriptionPaymentSchema,
} from '../models/subscriptionPayment.js';
import {
  SubscriptionPaymentList,
  subscriptionPaymentListSchema,
} from '../models/subscriptionPaymentList.js';
import {
  SubscriptionSimulationPayment,
  subscriptionSimulationPaymentSchema,
} from '../models/subscriptionSimulationPayment.js';
import {
  SubscriptionSimulationRequest,
  subscriptionSimulationRequestSchema,
} from '../models/subscriptionSimulationRequest.js';
import {
  SubscriptionStatus,
  subscriptionStatusSchema,
} from '../models/subscriptionStatus.js';
import {
  SubscriptionSuspendRequest,
  subscriptionSuspendRequestSchema,
} from '../models/subscriptionSuspendRequest.js';
import {
  SubscriptionUpdateRequest,
  subscriptionUpdateRequestSchema,
} from '../models/subscriptionUpdateRequest.js';
import { array, boolean, number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class SubscriptionsApi extends BaseApi {
  /**
   * Creates a new subscription. The token's payment method must be allowed for the subscription: with a
   * `subscription_plan` or `installment_plan`, it must be one the plan allows (otherwise
   * `SUBSCRIPTION_PAYMENT_TYPE_NOT_ALLOWED_FOR_PLAN` or `INSTALLMENT_PAYMENT_TYPE_NOT_ALLOWED_FOR_PLAN`);
   * without a plan, only card and Paidy tokens are accepted. Bank transfer tokens are rejected with
   * `PAYMENT_TYPE_NOT_ALLOWED`.
   *
   * @param idempotencyKey  An optional idempotency key to prevent double charges
   *                                                            and duplicate operations. We recommend a randomly
   *                                                            generated UUID (v4).
   * @param body            Create Subscription request
   * @return Response from the API call
   */
  async createSubscription(
    idempotencyKey?: string,
    body?: SubscriptionCreateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    const req = this.createRequest('POST', '/subscriptions');
    const mapped = req.prepareArgs({
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(subscriptionCreateRequestSchema)],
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
    return req.callAsJson(subscriptionSchema, requestOptions);
  }

  /**
   * Lists all subscriptions across all stores.
   *
   * @param search           Search by metadata values.
   * @param status           Filter subscriptions by current status.
   * @param mode             Filter subscriptions by processing mode.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listAllSubscriptions(
    search?: string,
    status?: SubscriptionStatus,
    mode?: ChargeMode,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionList>> {
    const req = this.createRequest('GET', '/subscriptions');
    const mapped = req.prepareArgs({
      search: [search, optional(string())],
      status: [status, optional(subscriptionStatusSchema)],
      mode: [mode, optional(chargeModeSchema)],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('search', mapped.search, plainPrefix);
    req.query('status', mapped.status, plainPrefix);
    req.query('mode', mapped.mode, plainPrefix);
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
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
    return req.callAsJson(subscriptionListSchema, requestOptions);
  }

  /**
   * Simulates the payment schedule that a subscription would follow, without creating a live
   * subscription or a transaction token. Returns a bare array of the scheduled payments that would
   * result from the given amount, currency, period (or cyclical period), and plan settings. Requires a
   * store application token: the store is taken from the token, not the URL. Merchant application tokens
   * are rejected with `403 INVALID_PERMISSIONS`; use the store-scoped Simulate Subscription Plan
   * endpoint (`POST /stores/{storeId}/subscriptions/simulate_plan`) instead.
   *
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                charges and duplicate operations. We recommend a
   *                                                                randomly generated UUID (v4).
   * @param body            Subscription Plan Simulation request
   * @return Response from the API call
   */
  async simulateSubscriptionPlan(
    idempotencyKey?: string,
    body?: SubscriptionSimulationRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionSimulationPayment[]>> {
    const req = this.createRequest('POST', '/subscriptions/simulate_plan');
    const mapped = req.prepareArgs({
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(subscriptionSimulationRequestSchema)],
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
    return req.callAsJson(
      array(subscriptionSimulationPaymentSchema),
      requestOptions
    );
  }

  /**
   * Lists all subscriptions for a specific store.
   *
   * @param storeId          The unique identifier of the store.
   * @param search           Search by metadata values.
   * @param status           Filter subscriptions by current status.
   * @param mode             Filter subscriptions by processing mode.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listStoreSubscriptions(
    storeId: string,
    search?: string,
    status?: SubscriptionStatus,
    mode?: ChargeMode,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      search: [search, optional(string())],
      status: [status, optional(subscriptionStatusSchema)],
      mode: [mode, optional(chargeModeSchema)],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('search', mapped.search, plainPrefix);
    req.query('status', mapped.status, plainPrefix);
    req.query('mode', mapped.mode, plainPrefix);
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions`;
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
    return req.callAsJson(subscriptionListSchema, requestOptions);
  }

  /**
   * Simulates the payment schedule that a subscription would follow for a specific store, without
   * creating a live subscription or a transaction token. Returns a bare array of the scheduled payments
   * that would result from the given amount, currency, period (or cyclical period), and plan settings.
   *
   * @param storeId         The unique identifier of the store.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                charges and duplicate operations. We recommend a
   *                                                                randomly generated UUID (v4).
   * @param body            Subscription Plan Simulation request
   * @return Response from the API call
   */
  async simulateStoreSubscriptionPlan(
    storeId: string,
    idempotencyKey?: string,
    body?: SubscriptionSimulationRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionSimulationPayment[]>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(subscriptionSimulationRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/simulate_plan`;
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
    return req.callAsJson(
      array(subscriptionSimulationPaymentSchema),
      requestOptions
    );
  }

  /**
   * Retrieves the details of an existing subscription.  Supports internal polling to wait for status
   * changes.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The Subscription ID.
   * @param polling If set to true, instructs the API to internally poll the subscription  status until it
   *                           changes from 'unverified' (the initial status) to  another status.
   * @return Response from the API call
   */
  async getSubscription(
    storeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      polling: [polling, optional(boolean())],
    });
    req.query('polling', mapped.polling, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.id}`;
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
    return req.callAsJson(subscriptionSchema, requestOptions);
  }

  /**
   * Updates the configuration, payment method, or schedule of a specific subscription.
   *
   * @param storeId         The unique identifier of the store.
   * @param id              The unique identifier of the resource.
   * @param idempotencyKey  An optional idempotency key to prevent double charges
   *                                                            and duplicate operations. We recommend a randomly
   *                                                            generated UUID (v4).
   * @param body            Properties to update on the subscription.
   * @return Response from the API call
   */
  async updateSubscription(
    storeId: string,
    id: string,
    idempotencyKey?: string,
    body?: SubscriptionUpdateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(subscriptionUpdateRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.id}`;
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
    return req.callAsJson(subscriptionSchema, requestOptions);
  }

  /**
   * Cancels an existing subscription. The subscription status will be  permanently changed to `canceled`
   * and it cannot be resumed.  Please proceed with caution.
   *
   * @param storeId The unique identifier of the store.
   * @param id      The unique identifier of the resource.
   * @return Response from the API call
   */
  async cancelSubscription(
    storeId: string,
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<void>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      id: [id, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.id}`;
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
   * Retrieves a list of all historical and scheduled payments for a  specific subscription.
   *
   * @param storeId          The unique identifier of the store.
   * @param subscriptionId   The unique identifier of the subscription.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listSubscriptionPayments(
    storeId: string,
    subscriptionId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionPaymentList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/payments`;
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
    return req.callAsJson(subscriptionPaymentListSchema, requestOptions);
  }

  /**
   * Retrieves the details of an individual payment associated with a specific subscription.
   *
   * @param storeId        The unique identifier of the store.
   * @param subscriptionId The unique identifier of the subscription.
   * @param paymentId      The unique identifier of the scheduled payment of a subscription
   * @return Response from the API call
   */
  async getSubscriptionPayment(
    storeId: string,
    subscriptionId: string,
    paymentId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionPayment>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      paymentId: [paymentId, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/payments/${mapped.paymentId}`;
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
    return req.callAsJson(subscriptionPaymentSchema, requestOptions);
  }

  /**
   * Updates properties of a specific scheduled payment for a subscription. Can be used to mark the
   * payment as paid, schedule a termination status, or set a retry interval.
   *
   * @param storeId         The unique identifier of the store.
   * @param subscriptionId  The unique identifier of the subscription.
   * @param paymentId       The unique identifier of the scheduled payment
   *                                                                  of a subscription
   * @param body            Request payload for updating a scheduled
   *                                                                  subscription payment.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                  charges and duplicate operations. We recommend a
   *                                                                  randomly generated UUID (v4).
   * @return Response from the API call
   */
  async updateSubscriptionPayment(
    storeId: string,
    subscriptionId: string,
    paymentId: string,
    body: SubscriptionPatchPaymentRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionPayment>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      paymentId: [paymentId, string()],
      body: [body, subscriptionPatchPaymentRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/payments/${mapped.paymentId}`;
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
    return req.callAsJson(subscriptionPaymentSchema, requestOptions);
  }

  /**
   * Retrieves the most recent charge created for a specific subscription. Returns 404 if no charges have
   * been attempted yet.
   *
   * @param storeId        The unique identifier of the store.
   * @param subscriptionId The unique identifier of the subscription.
   * @return Response from the API call
   */
  async getSubscriptionLatestCharge(
    storeId: string,
    subscriptionId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
    });
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/charges/latest`;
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
    return req.callAsJson(chargeSchema, requestOptions);
  }

  /**
   * Retrieves a paginated list of charges linked to a subscription. Backend search uses the same charge
   * search surface as normal charge listing and adds a subscription filter for the requested
   * subscription.
   *
   * @param merchantId       The unique identifier of the merchant.
   * @param storeId          The unique identifier of the store.
   * @param subscriptionId   The unique identifier of the subscription.
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listSubscriptionCharges(
    merchantId: string,
    storeId: string,
    subscriptionId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ChargeList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/charges`;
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
    return req.callAsJson(chargeListSchema, requestOptions);
  }

  /**
   * Retrieves a paginated list of all charge attempts made for a specific scheduled payment of a
   * subscription. Useful for inspecting retry history.
   *
   * @param storeId          The unique identifier of the store.
   * @param subscriptionId   The unique identifier of the subscription.
   * @param paymentId        The unique identifier of the scheduled payment of a subscription
   * @param limit            Maximum number of resources to return in one page.
   * @param cursor           Cursor pointing to the resource after which pagination should
   *                                                 continue.
   * @param cursorDirection  Pagination direction relative to the supplied cursor.
   * @return Response from the API call
   */
  async listChargesForSubscriptionPayment(
    storeId: string,
    subscriptionId: string,
    paymentId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ChargeList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      paymentId: [paymentId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/payments/${mapped.paymentId}/charges`;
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
    return req.callAsJson(chargeListSchema, requestOptions);
  }

  /**
   * Suspends a subscription that is currently `current` or `unpaid`. The `termination_mode` controls
   * when the suspension takes effect: `immediate` (default) suspends right away, `on_next_payment` waits
   * until the next scheduled payment date before suspending.
   *
   * @param storeId         The unique identifier of the store.
   * @param subscriptionId  The unique identifier of the subscription.
   * @param idempotencyKey  An optional idempotency key to prevent double charges
   *                                                             and duplicate operations. We recommend a randomly
   *                                                             generated UUID (v4).
   * @param body            Request payload for suspending a subscription.
   * @return Response from the API call
   */
  async suspendSubscription(
    storeId: string,
    subscriptionId: string,
    idempotencyKey?: string,
    body?: SubscriptionSuspendRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
      body: [body, optional(subscriptionSuspendRequestSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/suspend`;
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
    return req.callAsJson(subscriptionSchema, requestOptions);
  }

  /**
   * Resumes a subscription that is currently `suspended`, setting its status back to `unpaid` and
   * rescheduling the next payment. No request body is required.
   *
   * @param storeId         The unique identifier of the store.
   * @param subscriptionId  The unique identifier of the subscription.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and duplicate operations.
   *                                  We recommend a randomly generated UUID (v4).
   * @return Response from the API call
   */
  async unsuspendSubscription(
    storeId: string,
    subscriptionId: string,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/unsuspend`;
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
    return req.callAsJson(subscriptionSchema, requestOptions);
  }

  /**
   * Replaces the payment method (transaction token) used for a subscription. Useful when a card expires
   * or a customer wants to switch payment methods. The new token must belong to the same store, be
   * active, and match the subscription's processing mode (live/test). One-time tokens are not accepted;
   * use a recurring or subscription token. The token's payment method must be allowed for the
   * subscription: with a `subscription_plan` or `installment_plan`, it must be one the plan allows
   * (otherwise `SUBSCRIPTION_PAYMENT_TYPE_NOT_ALLOWED_FOR_PLAN` or
   * `INSTALLMENT_PAYMENT_TYPE_NOT_ALLOWED_FOR_PLAN`); without a plan, only card and Paidy tokens are
   * accepted. Bank transfer tokens are rejected with `PAYMENT_TYPE_NOT_ALLOWED`.
   *
   * @param storeId         The unique identifier of the store.
   * @param subscriptionId  The unique identifier of the subscription.
   * @param body            Request payload for replacing a subscription
   *                                                                payment token.
   * @param idempotencyKey  An optional idempotency key to prevent double
   *                                                                charges and duplicate operations. We recommend a
   *                                                                randomly generated UUID (v4).
   * @return Response from the API call
   */
  async updateSubscriptionToken(
    storeId: string,
    subscriptionId: string,
    body: SubscriptionPatchTokenRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      subscriptionId: [subscriptionId, string()],
      body: [body, subscriptionPatchTokenRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/stores/${mapped.storeId}/subscriptions/${mapped.subscriptionId}/token`;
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
    return req.callAsJson(subscriptionSchema, requestOptions);
  }
}
