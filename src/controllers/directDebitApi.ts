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
import {
  DirectDebitBankAccount,
  directDebitBankAccountSchema,
} from '../models/directDebitBankAccount.js';
import {
  DirectDebitBankAccountCreateRequest,
  directDebitBankAccountCreateRequestSchema,
} from '../models/directDebitBankAccountCreateRequest.js';
import {
  DirectDebitBankAccountList,
  directDebitBankAccountListSchema,
} from '../models/directDebitBankAccountList.js';
import {
  DirectDebitBankAccountStatus,
  directDebitBankAccountStatusSchema,
} from '../models/directDebitBankAccountStatus.js';
import {
  DirectDebitBankAccountType,
  directDebitBankAccountTypeSchema,
} from '../models/directDebitBankAccountType.js';
import {
  DirectDebitBankAccountUpdateRequest,
  directDebitBankAccountUpdateRequestSchema,
} from '../models/directDebitBankAccountUpdateRequest.js';
import {
  DirectDebitBankTransfer,
  directDebitBankTransferSchema,
} from '../models/directDebitBankTransfer.js';
import {
  DirectDebitBankTransferCreateRequest,
  directDebitBankTransferCreateRequestSchema,
} from '../models/directDebitBankTransferCreateRequest.js';
import {
  DirectDebitBankTransferList,
  directDebitBankTransferListSchema,
} from '../models/directDebitBankTransferList.js';
import {
  DirectDebitBankTransferLock,
  directDebitBankTransferLockSchema,
} from '../models/directDebitBankTransferLock.js';
import {
  DirectDebitBankTransferPatchRequest,
  directDebitBankTransferPatchRequestSchema,
} from '../models/directDebitBankTransferPatchRequest.js';
import {
  DirectDebitBankTransferStatus,
  directDebitBankTransferStatusSchema,
} from '../models/directDebitBankTransferStatus.js';
import {
  DirectDebitDebitDate,
  directDebitDebitDateSchema,
} from '../models/directDebitDebitDate.js';
import {
  DirectDebitMerchantConfiguration,
  directDebitMerchantConfigurationSchema,
} from '../models/directDebitMerchantConfiguration.js';
import {
  DirectDebitNotificationConfiguration,
  directDebitNotificationConfigurationSchema,
} from '../models/directDebitNotificationConfiguration.js';
import {
  DirectDebitRegistrationOrigin,
  directDebitRegistrationOriginSchema,
} from '../models/directDebitRegistrationOrigin.js';
import {
  DirectDebitSchedule,
  directDebitScheduleSchema,
} from '../models/directDebitSchedule.js';
import { number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class DirectDebitApi extends BaseApi {
  /**
   * Retrieves the merchant's direct debit configuration — whether direct debit is enabled and which
   * monthly debit cycle applies.
   *
   * @param merchantId The unique identifier of the merchant.
   * @return Response from the API call
   */
  async getDirectDebitConfiguration(
    merchantId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitMerchantConfiguration>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({ merchantId: [merchantId, string()] });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/configuration`;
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
    return req.callAsJson(
      directDebitMerchantConfigurationSchema,
      requestOptions
    );
  }

  /**
   * Retrieves which direct debit email notifications the merchant has opted into.
   *
   * @param merchantId The unique identifier of the merchant.
   * @return Response from the API call
   */
  async getDirectDebitNotificationConfiguration(
    merchantId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitNotificationConfiguration>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({ merchantId: [merchantId, string()] });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/notification-configuration`;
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
    return req.callAsJson(
      directDebitNotificationConfigurationSchema,
      requestOptions
    );
  }

  /**
   * Retrieves the key dates for the debit cycle currently in progress, based on the merchant's
   * configured cycle. Compare `merchant_bank_account_upload_deadline` against today to decide whether
   * transfers can still be registered or edited this month.
   *
   * @param merchantId The unique identifier of the merchant.
   * @return Response from the API call
   */
  async getDirectDebitCurrentSchedule(
    merchantId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitSchedule>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({ merchantId: [merchantId, string()] });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/schedules/current`;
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
    return req.callAsJson(directDebitScheduleSchema, requestOptions);
  }

  /**
   * Lists the consumer bank accounts registered for direct debit under this merchant.
   *
   * @param merchantId          The unique identifier of the merchant.
   * @param limit               Maximum number of resources to return in one page.
   * @param cursor              Cursor pointing to the resource after which
   *                                                             pagination should continue.
   * @param cursorDirection     Pagination direction relative to the supplied cursor.
   * @param userNumber          Filter by the merchant's own membership number for
   *                                                             the consumer (会員番号).
   * @param bankAccountId       Filter by a single bank account ID.
   * @param bankCode            Filter by the 4-digit bank code (銀行コード).
   * @param bankName            Filter by bank name in half-width katakana (銀行名).
   * @param branchCode          Filter by the 3-digit branch code (支店コード).
   * @param bankAccountType     Filter by deposit account type (預金種類).
   * @param bankAccountNumber   Filter by the 7-digit account number (口座番号).
   * @param bankAccountName     Filter by account holder name in half-width katakana
   *                                                             (口座名義).
   * @param registrationOrigin  Filter by where the bank account was registered from.
   * @param bankAccountStatus   Filter by bank account status. Omit to return every
   *                                                             status.
   * @param from                Show bank accounts created on or after this date (ISO-
   *                                                             8601).
   * @param to                  Show bank accounts created before this date (ISO-
   *                                                             8601).
   * @return Response from the API call
   */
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
  ): Promise<ApiResponse<DirectDebitBankAccountList>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
      userNumber: [userNumber, optional(string())],
      bankAccountId: [bankAccountId, optional(string())],
      bankCode: [bankCode, optional(string())],
      bankName: [bankName, optional(string())],
      branchCode: [branchCode, optional(string())],
      bankAccountType: [
        bankAccountType,
        optional(directDebitBankAccountTypeSchema),
      ],
      bankAccountNumber: [bankAccountNumber, optional(string())],
      bankAccountName: [bankAccountName, optional(string())],
      registrationOrigin: [
        registrationOrigin,
        optional(directDebitRegistrationOriginSchema),
      ],
      bankAccountStatus: [
        bankAccountStatus,
        optional(directDebitBankAccountStatusSchema),
      ],
      from: [from, optional(string())],
      to: [to, optional(string())],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.query('user_number', mapped.userNumber, plainPrefix);
    req.query('bank_account_id', mapped.bankAccountId, plainPrefix);
    req.query('bank_code', mapped.bankCode, plainPrefix);
    req.query('bank_name', mapped.bankName, plainPrefix);
    req.query('branch_code', mapped.branchCode, plainPrefix);
    req.query('bank_account_type', mapped.bankAccountType, plainPrefix);
    req.query('bank_account_number', mapped.bankAccountNumber, plainPrefix);
    req.query('bank_account_name', mapped.bankAccountName, plainPrefix);
    req.query('registration_origin', mapped.registrationOrigin, plainPrefix);
    req.query('bank_account_status', mapped.bankAccountStatus, plainPrefix);
    req.query('from', mapped.from, plainPrefix);
    req.query('to', mapped.to, plainPrefix);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts`;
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
    return req.callAsJson(directDebitBankAccountListSchema, requestOptions);
  }

  /**
   * Registers a consumer bank account for direct debit. The account is created and then verified against
   * the bank, so it starts out unusable — poll its `status` until it becomes `active` (or
   * `registration_failed`) before scheduling transfers against it.
   *
   * @param merchantId      The unique identifier of the merchant.
   * @param body            Request payload for registering a consumer
   *                                                                      bank account.
   * @param idempotencyKey  An optional idempotency key to prevent
   *                                                                      double charges and duplicate operations. We
   *                                                                      recommend a randomly generated UUID (v4).
   * @return Response from the API call
   */
  async createDirectDebitBankAccount(
    merchantId: string,
    body: DirectDebitBankAccountCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankAccount>> {
    const req = this.createRequest('POST');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      body: [body, directDebitBankAccountCreateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts`;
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
    return req.callAsJson(directDebitBankAccountSchema, requestOptions);
  }

  /**
   * Retrieves a single registered bank account, including its current verification status.
   *
   * @param merchantId    The unique identifier of the merchant.
   * @param bankAccountId The unique identifier of the direct debit bank account.
   * @return Response from the API call
   */
  async getDirectDebitBankAccount(
    merchantId: string,
    bankAccountId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankAccount>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankAccountId: [bankAccountId, string()],
    });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts/${mapped.bankAccountId}`;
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
    return req.callAsJson(directDebitBankAccountSchema, requestOptions);
  }

  /**
   * Updates a registered bank account. Changing bank details re-triggers verification with the bank.
   * Transfers already registered keep the details they were created with.
   *
   * @param merchantId      The unique identifier of the merchant.
   * @param bankAccountId   The unique identifier of the direct debit
   *                                                                      bank account.
   * @param body            Request payload for updating a registered
   *                                                                      bank account.
   * @param idempotencyKey  An optional idempotency key to prevent
   *                                                                      double charges and duplicate operations. We
   *                                                                      recommend a randomly generated UUID (v4).
   * @return Response from the API call
   */
  async updateDirectDebitBankAccount(
    merchantId: string,
    bankAccountId: string,
    body: DirectDebitBankAccountUpdateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankAccount>> {
    const req = this.createRequest('PATCH');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankAccountId: [bankAccountId, string()],
      body: [body, directDebitBankAccountUpdateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts/${mapped.bankAccountId}`;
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
    return req.callAsJson(directDebitBankAccountSchema, requestOptions);
  }

  /**
   * Deactivates a bank account so no further transfers can be registered against it. The record is
   * retained (status becomes `inactive`) rather than deleted, and can be re-enabled later.
   *
   * @param merchantId    The unique identifier of the merchant.
   * @param bankAccountId The unique identifier of the direct debit bank account.
   * @return Response from the API call
   */
  async deactivateDirectDebitBankAccount(
    merchantId: string,
    bankAccountId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankAccount>> {
    const req = this.createRequest('DELETE');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankAccountId: [bankAccountId, string()],
    });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts/${mapped.bankAccountId}`;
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
    return req.callAsJson(directDebitBankAccountSchema, requestOptions);
  }

  /**
   * Returns a deactivated bank account to `active` so transfers can be registered against it again. The
   * account must currently be `inactive`.
   *
   * @param merchantId      The unique identifier of the merchant.
   * @param bankAccountId   The unique identifier of the direct debit bank account.
   * @param idempotencyKey  An optional idempotency key to prevent double charges and duplicate operations.
   *                                  We recommend a randomly generated UUID (v4).
   * @return Response from the API call
   */
  async reenableDirectDebitBankAccount(
    merchantId: string,
    bankAccountId: string,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankAccount>> {
    const req = this.createRequest('POST');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankAccountId: [bankAccountId, string()],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts/${mapped.bankAccountId}/re-enable`;
    // No request body, but axios would label the POST form-urlencoded, which the
    // direct-debit server rejects with 415; it accepts application/json.
    req.header('Content-Type', 'application/json');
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
    return req.callAsJson(directDebitBankAccountSchema, requestOptions);
  }

  /**
   * Schedules a pull of funds from an active bank account. The transfer is queued for the merchant's
   * next debit cycle and stays editable until that cycle's upload deadline passes.
   *
   * @param merchantId      The unique identifier of the merchant.
   * @param bankAccountId   The unique identifier of the direct debit
   *                                                                       bank account.
   * @param body            Request payload for scheduling a transfer,
   *                                                                       in JPY.
   * @param idempotencyKey  An optional idempotency key to prevent
   *                                                                       double charges and duplicate operations. We
   *                                                                       recommend a randomly generated UUID (v4).
   * @return Response from the API call
   */
  async createDirectDebitBankTransfer(
    merchantId: string,
    bankAccountId: string,
    body: DirectDebitBankTransferCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankTransfer>> {
    const req = this.createRequest('POST');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankAccountId: [bankAccountId, string()],
      body: [body, directDebitBankTransferCreateRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-accounts/${mapped.bankAccountId}/bank-transfers`;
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
    return req.callAsJson(directDebitBankTransferSchema, requestOptions);
  }

  /**
   * Lists the direct debit transfers registered under this merchant, across all bank accounts.
   *
   * @param merchantId           The unique identifier of the merchant.
   * @param limit                Maximum number of resources to return in one page.
   * @param cursor               Cursor pointing to the resource after which
   *                                                              pagination should continue.
   * @param cursorDirection      Pagination direction relative to the supplied cursor.
   * @param bankTransferId       Filter by a single bank transfer ID.
   * @param bankTransferStart    Start of the year-month range in which the transfer
   *                                                              is scheduled to occur.
   * @param bankTransferEnd      End of the year-month range in which the transfer is
   *                                                              scheduled to occur.
   * @param debitDate            Filter by monthly debit cycle.
   * @param userNumber           Filter by the merchant's own membership number for
   *                                                              the consumer (会員番号).
   * @param bankAccountNumber    Filter by the 7-digit account number (口座番号).
   * @param bankAccountName      Filter by account holder name in half-width katakana
   *                                                              (口座名義).
   * @param lockStatus           Filter by lock status. Omit to return both locked
   *                                                              and unlocked transfers.
   * @param bankTransferStatus   Filter by transfer status. Omit to return every
   *                                                              status.
   * @return Response from the API call
   */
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
  ): Promise<ApiResponse<DirectDebitBankTransferList>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
      bankTransferId: [bankTransferId, optional(string())],
      bankTransferStart: [bankTransferStart, optional(string())],
      bankTransferEnd: [bankTransferEnd, optional(string())],
      debitDate: [debitDate, optional(directDebitDebitDateSchema)],
      userNumber: [userNumber, optional(string())],
      bankAccountNumber: [bankAccountNumber, optional(string())],
      bankAccountName: [bankAccountName, optional(string())],
      lockStatus: [lockStatus, optional(directDebitBankTransferLockSchema)],
      bankTransferStatus: [
        bankTransferStatus,
        optional(directDebitBankTransferStatusSchema),
      ],
    });
    req.query('limit', mapped.limit, plainPrefix);
    req.query('cursor', mapped.cursor, plainPrefix);
    req.query('cursor_direction', mapped.cursorDirection, plainPrefix);
    req.query('bank_transfer_id', mapped.bankTransferId, plainPrefix);
    req.query('bank_transfer_start', mapped.bankTransferStart, plainPrefix);
    req.query('bank_transfer_end', mapped.bankTransferEnd, plainPrefix);
    req.query('debit_date', mapped.debitDate, plainPrefix);
    req.query('user_number', mapped.userNumber, plainPrefix);
    req.query('bank_account_number', mapped.bankAccountNumber, plainPrefix);
    req.query('bank_account_name', mapped.bankAccountName, plainPrefix);
    req.query('lock_status', mapped.lockStatus, plainPrefix);
    req.query('bank_transfer_status', mapped.bankTransferStatus, plainPrefix);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-transfers`;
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
    return req.callAsJson(directDebitBankTransferListSchema, requestOptions);
  }

  /**
   * Retrieves a single transfer. Poll this after the cycle's result registration date to pick up the
   * outcome and, on failure, the bank's reason.
   *
   * @param merchantId     The unique identifier of the merchant.
   * @param bankTransferId The unique identifier of the direct debit bank transfer.
   * @return Response from the API call
   */
  async getDirectDebitBankTransfer(
    merchantId: string,
    bankTransferId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankTransfer>> {
    const req = this.createRequest('GET');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankTransferId: [bankTransferId, string()],
    });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-transfers/${mapped.bankTransferId}`;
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
    return req.callAsJson(directDebitBankTransferSchema, requestOptions);
  }

  /**
   * Changes a scheduled transfer's amount. Only permitted while the transfer is `unlocked` — once its
   * cycle's upload deadline passes the amount is fixed.
   *
   * @param merchantId      The unique identifier of the merchant.
   * @param bankTransferId  The unique identifier of the direct debit
   *                                                                      bank transfer.
   * @param body            Request payload for changing the transfer
   *                                                                      amount.
   * @param idempotencyKey  An optional idempotency key to prevent
   *                                                                      double charges and duplicate operations. We
   *                                                                      recommend a randomly generated UUID (v4).
   * @return Response from the API call
   */
  async updateDirectDebitBankTransfer(
    merchantId: string,
    bankTransferId: string,
    body: DirectDebitBankTransferPatchRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DirectDebitBankTransfer>> {
    const req = this.createRequest('PATCH');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankTransferId: [bankTransferId, string()],
      body: [body, directDebitBankTransferPatchRequestSchema],
      idempotencyKey: [idempotencyKey, optional(string())],
    });
    req.header('Content-Type', 'application/json');
    req.header('Idempotency-Key', mapped.idempotencyKey);
    req.json(mapped.body);
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-transfers/${mapped.bankTransferId}`;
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
    return req.callAsJson(directDebitBankTransferSchema, requestOptions);
  }

  /**
   * Cancels a scheduled transfer so it is not sent to the bank. Only permitted while the transfer is
   * `unlocked`.
   *
   * @param merchantId     The unique identifier of the merchant.
   * @param bankTransferId The unique identifier of the direct debit bank transfer.
   * @return Response from the API call
   */
  async deleteDirectDebitBankTransfer(
    merchantId: string,
    bankTransferId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<void>> {
    const req = this.createRequest('DELETE');
    req.baseUrl('directDebit');
    const mapped = req.prepareArgs({
      merchantId: [merchantId, string()],
      bankTransferId: [bankTransferId, string()],
    });
    req.appendTemplatePath`/merchants/${mapped.merchantId}/bank-transfers/${mapped.bankTransferId}`;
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
}
