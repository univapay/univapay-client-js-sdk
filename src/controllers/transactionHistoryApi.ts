/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions, unindexedPrefix } from '../core.js';
import {
  BankTransferPaymentStatus,
  bankTransferPaymentStatusSchema,
} from '../models/bankTransferPaymentStatus.js';
import {
  CursorDirectionQuery,
  cursorDirectionQuerySchema,
} from '../models/cursorDirectionQuery.js';
import {
  TransactionHistoryList,
  transactionHistoryListSchema,
} from '../models/transactionHistoryList.js';
import {
  TransactionHistoryMode,
  transactionHistoryModeSchema,
} from '../models/transactionHistoryMode.js';
import {
  TransactionHistoryServiceProvider,
  transactionHistoryServiceProviderSchema,
} from '../models/transactionHistoryServiceProvider.js';
import {
  TransactionHistoryStatus,
  transactionHistoryStatusSchema,
} from '../models/transactionHistoryStatus.js';
import {
  TransactionHistoryType,
  transactionHistoryTypeSchema,
} from '../models/transactionHistoryType.js';
import { array, number, optional, string } from '../schema.js';
import { BaseApi } from './baseApi.js';
import { ApiError } from '@apimatic/core';
import { ExternalApiError } from '../errors/externalApiError.js';

export class TransactionHistoryApi extends BaseApi {
  /**
   * Returns a paginated, searchable history of charges and refunds across all of the merchant's stores,
   * combining both resource types into a single unified row shape.
   *
   * @param mode                                   Filter by environment mode.
   * @param shortId                                Filter by the last 6
   *                                                                                      characters of a resource's
   *                                                                                      UUID. Must be exactly 6
   *                                                                                      characters.
   * @param from                                   Show rows created on or
   *                                                                                      after this date. Accepts
   *                                                                                      epoch-millis or an ISO-8601
   *                                                                                      date-time. Must not be later
   *                                                                                      than `to`.
   * @param to                                     Show rows created on or
   *                                                                                      before this date. Accepts
   *                                                                                      epoch-millis or an ISO-8601
   *                                                                                      date-time. Must not be
   *                                                                                      earlier than `from`.
   * @param status                                 Filter by status. Accepts
   *                                                                                      any charge or refund status
   *                                                                                      value.
   * @param type                                   Filter by row type.
   * @param search                                 Free-text search across
   *                                                                                      cardholder/customer name and
   *                                                                                      email. Wrap a value in quotes
   *                                                                                      (`"first last"`) for an exact-
   *                                                                                      phrase match; an unquoted
   *                                                                                      value matches partially.
   * @param email                                  Filter by email address.
   * @param id                                     Filter by exact charge or
   *                                                                                      refund ID.
   * @param metadata                               Filter by metadata.
   * @param cardExp                                Filter by card expiration,
   *                                                                                      in `yyyy-MM` format.
   * @param cardLastFour                           Filter by the last 4 digits
   *                                                                                      of the card. Must be exactly
   *                                                                                      4 characters.
   * @param cardholder                             Filter by cardholder name.
   *                                                                                      Partial match by default;
   *                                                                                      wrap in quotes for an exact-
   *                                                                                      phrase match.
   * @param cardBrand                              Deprecated legacy alias of
   *                                                                                      `brand`; use `brand` instead.
   *                                                                                      Repeatable via the `[]`
   *                                                                                      suffix (e.g.
   *                                                                                      `card_brand[]=visa&card_brand
   *                                                                                      []=jcb`). Raw brand
   *                                                                                      identifiers vary by payment
   *                                                                                      type — see the `user_data.
   *                                                                                      brand` field on this
   *                                                                                      endpoint's response.
   * @param brand                                  Filter by brand. Repeatable
   *                                                                                      via the `[]` suffix (e.g.
   *                                                                                      `brand[]=visa&brand[]=jcb`).
   *                                                                                      Raw brand identifiers vary by
   *                                                                                      payment type — see the
   *                                                                                      `user_data.brand` field on
   *                                                                                      this endpoint's response.
   * @param brands                                 Deprecated legacy alias of
   *                                                                                      `brand`; use `brand` instead.
   *                                                                                      Repeatable via the `[]`
   *                                                                                      suffix (e.g.
   *                                                                                      `brands[]=visa&brands[]=jcb`).
   *                                                                                      Raw brand identifiers vary
   *                                                                                      by payment type — see the
   *                                                                                      `user_data.brand` field on
   *                                                                                      this endpoint's response.
   * @param currency                               Filter by currency (ISO-
   *                                                                                      4217).
   * @param serviceProvider                        Filter by service provider.
   * @param serviceProviders                       Filter by service provider.
   *                                                                                      Repeatable via the `[]`
   *                                                                                      suffix (e.g.
   *                                                                                      `service_providers[]=credit&s
   *                                                                                      ervice_providers[]=paidy`).
   *                                                                                      Must not be empty; duplicate
   *                                                                                      values are deduplicated.
   * @param gatewayTransactionId                   Filter by the gateway's own
   *                                                                                      transaction ID (free text).
   * @param bankTransferPaymentStatuses            Filter bank transfer rows by
   *                                                                                      payment status. Repeatable
   *                                                                                      via the `[]` suffix (e.g.
   *                                                                                      `bank_transfer_payment_status
   *                                                                                      es[]=unpaid&bank_transfer_pay
   *                                                                                      ment_statuses[]=exact`).
   * @param bankTransferLatestDepositDateFrom      Start of the range
   *                                                                                      (inclusive) for
   *                                                                                      `bank_transfer_latest_deposit
   *                                                                                      _date`. Accepts epoch-millis
   *                                                                                      or an ISO-8601 date-time.
   * @param bankTransferLatestDepositDateTo        End of the range (inclusive)
   *                                                                                      for
   *                                                                                      `bank_transfer_latest_deposit
   *                                                                                      _date`. Accepts epoch-millis
   *                                                                                      or an ISO-8601 date-time.
   * @param limit                                  Maximum number of resources
   *                                                                                      to return in one page.
   * @param cursor                                 Cursor pointing to the
   *                                                                                      resource after which
   *                                                                                      pagination should continue.
   * @param cursorDirection                        Pagination direction
   *                                                                                      relative to the supplied
   *                                                                                      cursor.
   * @return Response from the API call
   */
  async listTransactionHistory(
    mode?: TransactionHistoryMode,
    shortId?: string,
    from?: string,
    to?: string,
    status?: TransactionHistoryStatus,
    type?: TransactionHistoryType,
    search?: string,
    email?: string,
    id?: string,
    metadata?: string,
    cardExp?: string,
    cardLastFour?: string,
    cardholder?: string,
    cardBrand?: string[],
    brand?: string[],
    brands?: string[],
    currency?: string,
    serviceProvider?: TransactionHistoryServiceProvider,
    serviceProviders?: TransactionHistoryServiceProvider[],
    gatewayTransactionId?: string,
    bankTransferPaymentStatuses?: BankTransferPaymentStatus[],
    bankTransferLatestDepositDateFrom?: string,
    bankTransferLatestDepositDateTo?: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionHistoryList>> {
    const req = this.createRequest('GET', '/transaction_history');
    const mapped = req.prepareArgs({
      mode: [mode, optional(transactionHistoryModeSchema)],
      shortId: [shortId, optional(string())],
      from: [from, optional(string())],
      to: [to, optional(string())],
      status: [status, optional(transactionHistoryStatusSchema)],
      type: [type, optional(transactionHistoryTypeSchema)],
      search: [search, optional(string())],
      email: [email, optional(string())],
      id: [id, optional(string())],
      metadata: [metadata, optional(string())],
      cardExp: [cardExp, optional(string())],
      cardLastFour: [cardLastFour, optional(string())],
      cardholder: [cardholder, optional(string())],
      cardBrand: [cardBrand, optional(array(string()))],
      brand: [brand, optional(array(string()))],
      brands: [brands, optional(array(string()))],
      currency: [currency, optional(string())],
      serviceProvider: [
        serviceProvider,
        optional(transactionHistoryServiceProviderSchema),
      ],
      serviceProviders: [
        serviceProviders,
        optional(array(transactionHistoryServiceProviderSchema)),
      ],
      gatewayTransactionId: [gatewayTransactionId, optional(string())],
      bankTransferPaymentStatuses: [
        bankTransferPaymentStatuses,
        optional(array(bankTransferPaymentStatusSchema)),
      ],
      bankTransferLatestDepositDateFrom: [
        bankTransferLatestDepositDateFrom,
        optional(string()),
      ],
      bankTransferLatestDepositDateTo: [
        bankTransferLatestDepositDateTo,
        optional(string()),
      ],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('mode', mapped.mode, unindexedPrefix);
    req.query('short_id', mapped.shortId, unindexedPrefix);
    req.query('from', mapped.from, unindexedPrefix);
    req.query('to', mapped.to, unindexedPrefix);
    req.query('status', mapped.status, unindexedPrefix);
    req.query('type', mapped.type, unindexedPrefix);
    req.query('search', mapped.search, unindexedPrefix);
    req.query('email', mapped.email, unindexedPrefix);
    req.query('id', mapped.id, unindexedPrefix);
    req.query('metadata', mapped.metadata, unindexedPrefix);
    req.query('card_exp', mapped.cardExp, unindexedPrefix);
    req.query('card_last_four', mapped.cardLastFour, unindexedPrefix);
    req.query('cardholder', mapped.cardholder, unindexedPrefix);
    req.query('card_brand[]', mapped.cardBrand, unindexedPrefix);
    req.query('brand[]', mapped.brand, unindexedPrefix);
    req.query('brands[]', mapped.brands, unindexedPrefix);
    req.query('currency', mapped.currency, unindexedPrefix);
    req.query('service_provider', mapped.serviceProvider, unindexedPrefix);
    req.query('service_providers[]', mapped.serviceProviders, unindexedPrefix);
    req.query(
      'gateway_transaction_id',
      mapped.gatewayTransactionId,
      unindexedPrefix
    );
    req.query(
      'bank_transfer_payment_statuses[]',
      mapped.bankTransferPaymentStatuses,
      unindexedPrefix
    );
    req.query(
      'bank_transfer_latest_deposit_date.from',
      mapped.bankTransferLatestDepositDateFrom,
      unindexedPrefix
    );
    req.query(
      'bank_transfer_latest_deposit_date.to',
      mapped.bankTransferLatestDepositDateTo,
      unindexedPrefix
    );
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
    return req.callAsJson(transactionHistoryListSchema, requestOptions);
  }

  /**
   * Returns a paginated, searchable history of charges and refunds for a single store, combining both
   * resource types into a single unified row shape.
   *
   * @param storeId                                The unique identifier of the
   *                                                                                      store.
   * @param mode                                   Filter by environment mode.
   * @param shortId                                Filter by the last 6
   *                                                                                      characters of a resource's
   *                                                                                      UUID. Must be exactly 6
   *                                                                                      characters.
   * @param from                                   Show rows created on or
   *                                                                                      after this date. Accepts
   *                                                                                      epoch-millis or an ISO-8601
   *                                                                                      date-time. Must not be later
   *                                                                                      than `to`.
   * @param to                                     Show rows created on or
   *                                                                                      before this date. Accepts
   *                                                                                      epoch-millis or an ISO-8601
   *                                                                                      date-time. Must not be
   *                                                                                      earlier than `from`.
   * @param status                                 Filter by status. Accepts
   *                                                                                      any charge or refund status
   *                                                                                      value.
   * @param type                                   Filter by row type.
   * @param search                                 Free-text search across
   *                                                                                      cardholder/customer name and
   *                                                                                      email. Wrap a value in quotes
   *                                                                                      (`"first last"`) for an exact-
   *                                                                                      phrase match; an unquoted
   *                                                                                      value matches partially.
   * @param email                                  Filter by email address.
   * @param id                                     Filter by exact charge or
   *                                                                                      refund ID.
   * @param metadata                               Filter by metadata.
   * @param cardExp                                Filter by card expiration,
   *                                                                                      in `yyyy-MM` format.
   * @param cardLastFour                           Filter by the last 4 digits
   *                                                                                      of the card. Must be exactly
   *                                                                                      4 characters.
   * @param cardholder                             Filter by cardholder name.
   *                                                                                      Partial match by default;
   *                                                                                      wrap in quotes for an exact-
   *                                                                                      phrase match.
   * @param cardBrand                              Deprecated legacy alias of
   *                                                                                      `brand`; use `brand` instead.
   *                                                                                      Repeatable via the `[]`
   *                                                                                      suffix (e.g.
   *                                                                                      `card_brand[]=visa&card_brand
   *                                                                                      []=jcb`). Raw brand
   *                                                                                      identifiers vary by payment
   *                                                                                      type — see the `user_data.
   *                                                                                      brand` field on this
   *                                                                                      endpoint's response.
   * @param brand                                  Filter by brand. Repeatable
   *                                                                                      via the `[]` suffix (e.g.
   *                                                                                      `brand[]=visa&brand[]=jcb`).
   *                                                                                      Raw brand identifiers vary by
   *                                                                                      payment type — see the
   *                                                                                      `user_data.brand` field on
   *                                                                                      this endpoint's response.
   * @param brands                                 Deprecated legacy alias of
   *                                                                                      `brand`; use `brand` instead.
   *                                                                                      Repeatable via the `[]`
   *                                                                                      suffix (e.g.
   *                                                                                      `brands[]=visa&brands[]=jcb`).
   *                                                                                      Raw brand identifiers vary
   *                                                                                      by payment type — see the
   *                                                                                      `user_data.brand` field on
   *                                                                                      this endpoint's response.
   * @param currency                               Filter by currency (ISO-
   *                                                                                      4217).
   * @param serviceProvider                        Filter by service provider.
   * @param serviceProviders                       Filter by service provider.
   *                                                                                      Repeatable via the `[]`
   *                                                                                      suffix (e.g.
   *                                                                                      `service_providers[]=credit&s
   *                                                                                      ervice_providers[]=paidy`).
   *                                                                                      Must not be empty; duplicate
   *                                                                                      values are deduplicated.
   * @param gatewayTransactionId                   Filter by the gateway's own
   *                                                                                      transaction ID (free text).
   * @param bankTransferPaymentStatuses            Filter bank transfer rows by
   *                                                                                      payment status. Repeatable
   *                                                                                      via the `[]` suffix (e.g.
   *                                                                                      `bank_transfer_payment_status
   *                                                                                      es[]=unpaid&bank_transfer_pay
   *                                                                                      ment_statuses[]=exact`).
   * @param bankTransferLatestDepositDateFrom      Start of the range
   *                                                                                      (inclusive) for
   *                                                                                      `bank_transfer_latest_deposit
   *                                                                                      _date`. Accepts epoch-millis
   *                                                                                      or an ISO-8601 date-time.
   * @param bankTransferLatestDepositDateTo        End of the range (inclusive)
   *                                                                                      for
   *                                                                                      `bank_transfer_latest_deposit
   *                                                                                      _date`. Accepts epoch-millis
   *                                                                                      or an ISO-8601 date-time.
   * @param limit                                  Maximum number of resources
   *                                                                                      to return in one page.
   * @param cursor                                 Cursor pointing to the
   *                                                                                      resource after which
   *                                                                                      pagination should continue.
   * @param cursorDirection                        Pagination direction
   *                                                                                      relative to the supplied
   *                                                                                      cursor.
   * @return Response from the API call
   */
  async listStoreTransactionHistory(
    storeId: string,
    mode?: TransactionHistoryMode,
    shortId?: string,
    from?: string,
    to?: string,
    status?: TransactionHistoryStatus,
    type?: TransactionHistoryType,
    search?: string,
    email?: string,
    id?: string,
    metadata?: string,
    cardExp?: string,
    cardLastFour?: string,
    cardholder?: string,
    cardBrand?: string[],
    brand?: string[],
    brands?: string[],
    currency?: string,
    serviceProvider?: TransactionHistoryServiceProvider,
    serviceProviders?: TransactionHistoryServiceProvider[],
    gatewayTransactionId?: string,
    bankTransferPaymentStatuses?: BankTransferPaymentStatus[],
    bankTransferLatestDepositDateFrom?: string,
    bankTransferLatestDepositDateTo?: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionHistoryList>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      storeId: [storeId, string()],
      mode: [mode, optional(transactionHistoryModeSchema)],
      shortId: [shortId, optional(string())],
      from: [from, optional(string())],
      to: [to, optional(string())],
      status: [status, optional(transactionHistoryStatusSchema)],
      type: [type, optional(transactionHistoryTypeSchema)],
      search: [search, optional(string())],
      email: [email, optional(string())],
      id: [id, optional(string())],
      metadata: [metadata, optional(string())],
      cardExp: [cardExp, optional(string())],
      cardLastFour: [cardLastFour, optional(string())],
      cardholder: [cardholder, optional(string())],
      cardBrand: [cardBrand, optional(array(string()))],
      brand: [brand, optional(array(string()))],
      brands: [brands, optional(array(string()))],
      currency: [currency, optional(string())],
      serviceProvider: [
        serviceProvider,
        optional(transactionHistoryServiceProviderSchema),
      ],
      serviceProviders: [
        serviceProviders,
        optional(array(transactionHistoryServiceProviderSchema)),
      ],
      gatewayTransactionId: [gatewayTransactionId, optional(string())],
      bankTransferPaymentStatuses: [
        bankTransferPaymentStatuses,
        optional(array(bankTransferPaymentStatusSchema)),
      ],
      bankTransferLatestDepositDateFrom: [
        bankTransferLatestDepositDateFrom,
        optional(string()),
      ],
      bankTransferLatestDepositDateTo: [
        bankTransferLatestDepositDateTo,
        optional(string()),
      ],
      limit: [limit, optional(number())],
      cursor: [cursor, optional(string())],
      cursorDirection: [cursorDirection, optional(cursorDirectionQuerySchema)],
    });
    req.query('mode', mapped.mode, unindexedPrefix);
    req.query('short_id', mapped.shortId, unindexedPrefix);
    req.query('from', mapped.from, unindexedPrefix);
    req.query('to', mapped.to, unindexedPrefix);
    req.query('status', mapped.status, unindexedPrefix);
    req.query('type', mapped.type, unindexedPrefix);
    req.query('search', mapped.search, unindexedPrefix);
    req.query('email', mapped.email, unindexedPrefix);
    req.query('id', mapped.id, unindexedPrefix);
    req.query('metadata', mapped.metadata, unindexedPrefix);
    req.query('card_exp', mapped.cardExp, unindexedPrefix);
    req.query('card_last_four', mapped.cardLastFour, unindexedPrefix);
    req.query('cardholder', mapped.cardholder, unindexedPrefix);
    req.query('card_brand[]', mapped.cardBrand, unindexedPrefix);
    req.query('brand[]', mapped.brand, unindexedPrefix);
    req.query('brands[]', mapped.brands, unindexedPrefix);
    req.query('currency', mapped.currency, unindexedPrefix);
    req.query('service_provider', mapped.serviceProvider, unindexedPrefix);
    req.query('service_providers[]', mapped.serviceProviders, unindexedPrefix);
    req.query(
      'gateway_transaction_id',
      mapped.gatewayTransactionId,
      unindexedPrefix
    );
    req.query(
      'bank_transfer_payment_statuses[]',
      mapped.bankTransferPaymentStatuses,
      unindexedPrefix
    );
    req.query(
      'bank_transfer_latest_deposit_date.from',
      mapped.bankTransferLatestDepositDateFrom,
      unindexedPrefix
    );
    req.query(
      'bank_transfer_latest_deposit_date.to',
      mapped.bankTransferLatestDepositDateTo,
      unindexedPrefix
    );
    req.query('limit', mapped.limit, unindexedPrefix);
    req.query('cursor', mapped.cursor, unindexedPrefix);
    req.query('cursor_direction', mapped.cursorDirection, unindexedPrefix);
    req.appendTemplatePath`/stores/${mapped.storeId}/transaction_history`;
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
    return req.callAsJson(transactionHistoryListSchema, requestOptions);
  }
}
