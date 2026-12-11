/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { createAuthProviderFromConfig } from './authProvider.js';
import {
  AuthParams,
  ClientInterface,
  SdkRequestBuilder,
  SdkRequestBuilderFactory,
  Server,
} from './clientInterface.js';
import { Configuration, Environment } from './configuration.js';
import {
  DEFAULT_CONFIGURATION,
  DEFAULT_RETRY_CONFIG,
  DEFAULT_LOGGING_OPTIONS,
} from './defaultConfiguration.js';
import {
  ApiLogger,
  ApiResponse,
  LoggingOptions,
  mergeLoggingOptions,
  RequestOptions,
} from './core.js';
import { ApiError } from './core.js';
import { CancelsApi } from './controllers/cancelsApi.js';
import { ChargesApi } from './controllers/chargesApi.js';
import { CheckoutApi } from './controllers/checkoutApi.js';
import { DirectDebitApi } from './controllers/directDebitApi.js';
import { MerchantsApi } from './controllers/merchantsApi.js';
import { RefundsApi } from './controllers/refundsApi.js';
import { StoresApi } from './controllers/storesApi.js';
import { SubscriptionsApi } from './controllers/subscriptionsApi.js';
import { TransactionHistoryApi } from './controllers/transactionHistoryApi.js';
import { TransactionTokensApi } from './controllers/transactionTokensApi.js';
import { WebhooksApi } from './controllers/webhooksApi.js';
import { BankTransferLedgerList } from './models/bankTransferLedgerList.js';
import { Cancel } from './models/cancel.js';
import { CancelCreateRequest } from './models/cancelCreateRequest.js';
import { CancelList } from './models/cancelList.js';
import { CancelUpdateRequest } from './models/cancelUpdateRequest.js';
import { Charge } from './models/charge.js';
import { ChargeList } from './models/chargeList.js';
import { ChargeCaptureRequest } from './models/chargeCaptureRequest.js';
import { ChargeMode } from './models/chargeMode.js';
import { ChargeUpdateRequest } from './models/chargeUpdateRequest.js';
import { CursorDirectionQuery } from './models/cursorDirectionQuery.js';
import { CustomsDeclarationCreateRequest } from './models/customsDeclarationCreateRequest.js';
import { CustomsDeclarationPatchRequest } from './models/customsDeclarationPatchRequest.js';
import { CustomsDeclarationWebhookData } from './models/customsDeclarationWebhookData.js';
import { IssuerToken } from './models/issuerToken.js';
import { ModeQuery } from './models/modeQuery.js';
import { Refund } from './models/refund.js';
import { RefundCreateRequest } from './models/refundCreateRequest.js';
import { RefundList } from './models/refundList.js';
import { RefundUpdateRequest } from './models/refundUpdateRequest.js';
import { Subscription } from './models/subscription.js';
import { SubscriptionList } from './models/subscriptionList.js';
import { SubscriptionPatchPaymentRequest } from './models/subscriptionPatchPaymentRequest.js';
import { SubscriptionPatchTokenRequest } from './models/subscriptionPatchTokenRequest.js';
import { SubscriptionPayment } from './models/subscriptionPayment.js';
import { SubscriptionPaymentList } from './models/subscriptionPaymentList.js';
import { SubscriptionSimulationPayment } from './models/subscriptionSimulationPayment.js';
import { SubscriptionSimulationRequest } from './models/subscriptionSimulationRequest.js';
import { SubscriptionStatus } from './models/subscriptionStatus.js';
import { SubscriptionSuspendRequest } from './models/subscriptionSuspendRequest.js';
import { SubscriptionUpdateRequest } from './models/subscriptionUpdateRequest.js';
import { ThreeDsIssuerToken } from './models/threeDsIssuerToken.js';
import { BankTransferPaymentStatus } from './models/bankTransferPaymentStatus.js';
import { CreateCustomerIdRequest } from './models/createCustomerIdRequest.js';
import { CreateCustomerIdResponse } from './models/createCustomerIdResponse.js';
import { EnableTokenThreeDsRequest } from './models/enableTokenThreeDsRequest.js';
import { TransactionHistoryList } from './models/transactionHistoryList.js';
import { TransactionHistoryMode } from './models/transactionHistoryMode.js';
import { TransactionHistoryServiceProvider } from './models/transactionHistoryServiceProvider.js';
import { TransactionHistoryStatus } from './models/transactionHistoryStatus.js';
import { TransactionHistoryType } from './models/transactionHistoryType.js';
import { TransactionToken } from './models/containers/transactionToken.js';
import { TransactionTokenActiveFilter } from './models/transactionTokenActiveFilter.js';
import { WebhookActiveFilter } from './models/webhookActiveFilter.js';
import { TransactionTokenList } from './models/transactionTokenList.js';
import { TransactionTokenListType } from './models/transactionTokenListType.js';
import { TransactionTokenUpdateRequest } from './models/transactionTokenUpdateRequest.js';
import { Webhook } from './models/webhook.js';
import { WebhookCreateRequest } from './models/webhookCreateRequest.js';
import { WebhookEventList } from './models/webhookEventList.js';
import { WebhookList } from './models/webhookList.js';
import { WebhookUpdateRequest } from './models/webhookUpdateRequest.js';
import { pathTemplate, SkipEncode } from './core.js';
import { setHeader } from './core.js';
import { updateUserAgent } from './core.js';
import {
  AbortError,
  AuthenticatorInterface,
  createRequestBuilderFactory,
  HttpClientInterface,
  RetryConfiguration,
} from './core.js';
import { HttpClient } from './clientAdapter.js';
// Hand-authored extensions live in extensions.ts (a file APIMatic never
// generates) to avoid regeneration conflicts. Importing it also augments the
// generated API classes with the poll* helpers.
import {
  readUuidClaim,
  requireMerchantId,
  requireStoreId,
  withIdempotencyHeader,
} from './extensions.js';

export class Client implements ClientInterface {
  private _config: Readonly<Configuration>;
  private _timeout: number;
  private _retryConfig: RetryConfiguration;
  private _loggingOp: LoggingOptions;
  private _requestBuilderFactory: SdkRequestBuilderFactory;
  private _userAgent: string;
  // Controllers reached through the accessors below. Held per client instance
  // and never module-level, so a client from withConfiguration() — which builds
  // a fresh Client — cannot inherit another's controller and send requests with
  // the wrong credentials.
  private _cancels?: CancelsApi;
  private _charges?: ChargesApi;
  private _checkout?: CheckoutApi;
  private _directDebit?: DirectDebitApi;
  private _merchants?: MerchantsApi;
  private _refunds?: RefundsApi;
  private _stores?: StoresApi;
  private _subscriptions?: SubscriptionsApi;
  private _transactionHistory?: TransactionHistoryApi;
  private _transactionTokens?: TransactionTokensApi;
  private _webhooks?: WebhooksApi;

  constructor(config?: Partial<Configuration>) {
    this._config = {
      ...DEFAULT_CONFIGURATION,
      ...config,
    };
    this._retryConfig = {
      ...DEFAULT_RETRY_CONFIG,
      ...this._config.httpClientOptions?.retryConfig,
    };
    this._loggingOp = this._config.logging
      ? mergeLoggingOptions(this._config.logging ?? {})
      : mergeLoggingOptions(
          this._config.logging ?? {},
          DEFAULT_LOGGING_OPTIONS
        );
    this._timeout =
      typeof this._config.httpClientOptions?.timeout != 'undefined'
        ? this._config.httpClientOptions.timeout
        : this._config.timeout;
    this._userAgent = updateUserAgent(
      'TypeScript-SDK/1.2.4 (OS: {os-info}, Engine: {engine}/{engine-version})'
    );
    this._requestBuilderFactory = createRequestHandlerFactory(
      (server) => getBaseUri(server, this._config),
      createAuthProviderFromConfig(this._config),
      new HttpClient(AbortError, {
        timeout: this._timeout,
        clientConfigOverrides: this._config.unstable_httpClientOptions,
        httpAgent: this._config.httpClientOptions?.httpAgent,
        httpsAgent: this._config.httpClientOptions?.httpsAgent,
        proxySettings: this._config.httpClientOptions?.proxySettings,
      }),
      [
        withErrorHandlers,
        withUserAgent(this._userAgent),
        withAuthenticationByDefault,
        withIdempotencyHeader,
      ],
      this._retryConfig,
      this._loggingOp
    );
  }

  public getRequestBuilderFactory(): SdkRequestBuilderFactory {
    return this._requestBuilderFactory;
  }

  /**
   * The merchant this client's app token was issued for, decoded from the
   * configured JWT.
   *
   * Both merchant-level and store-level app tokens carry a merchant, so this
   * is set for either kind of token.
   *
   * @returns The merchant id as a UUID string, or null if no JWT is configured
   *          or its `merchant_id` claim is absent or not a UUID.
   */
  public getCurrentMerchantId(): string | null {
    return readUuidClaim(
      this._config.bearerAuthCredentials?.jwtToken,
      'merchant_id'
    );
  }

  /**
   * The store this client's app token was issued for, decoded from the
   * configured JWT.
   *
   * Only store-level app tokens are scoped to a store. A merchant-level token
   * carries no `store_id` claim, so this returns null for one — use
   * {@link StoresApi} to list the merchant's stores instead.
   *
   * @returns The store id as a UUID string, or null if no JWT is configured or
   *          its `store_id` claim is absent or not a UUID.
   */
  public getCurrentStoreId(): string | null {
    return readUuidClaim(
      this._config.bearerAuthCredentials?.jwtToken,
      'store_id'
    );
  }

  // ── Controllers ───────────────────────────────────────────────────────────
  //
  // The other six SDKs expose their controllers off the client (`client.charges`
  // in Python and Ruby, `getChargesApi()` in Java and PHP, `ChargesApi` in C#
  // and Go); this SDK left callers to write `new ChargesApi(client)` themselves.
  // Exposing them here matches those six, and lets the store-scoped convenience
  // calls below delegate without each one hand-rolling its own controller.
  //
  // Each is built on first use and then reused, so repeated calls do not
  // allocate a controller per request.

  /** Controller for the Cancels endpoints. */
  public get cancels(): CancelsApi {
    this._cancels = this._cancels ?? new CancelsApi(this);
    return this._cancels;
  }

  /** Controller for the Charges endpoints. */
  public get charges(): ChargesApi {
    this._charges = this._charges ?? new ChargesApi(this);
    return this._charges;
  }

  /** Controller for the Checkout endpoints. */
  public get checkout(): CheckoutApi {
    this._checkout = this._checkout ?? new CheckoutApi(this);
    return this._checkout;
  }

  /** Controller for the Direct Debit endpoints. */
  public get directDebit(): DirectDebitApi {
    this._directDebit = this._directDebit ?? new DirectDebitApi(this);
    return this._directDebit;
  }

  /** Controller for the Merchants endpoints. */
  public get merchants(): MerchantsApi {
    this._merchants = this._merchants ?? new MerchantsApi(this);
    return this._merchants;
  }

  /** Controller for the Refunds endpoints. */
  public get refunds(): RefundsApi {
    this._refunds = this._refunds ?? new RefundsApi(this);
    return this._refunds;
  }

  /** Controller for the Stores endpoints. */
  public get stores(): StoresApi {
    this._stores = this._stores ?? new StoresApi(this);
    return this._stores;
  }

  /** Controller for the Subscriptions endpoints. */
  public get subscriptions(): SubscriptionsApi {
    this._subscriptions = this._subscriptions ?? new SubscriptionsApi(this);
    return this._subscriptions;
  }

  /** Controller for the Transaction History endpoints. */
  public get transactionHistory(): TransactionHistoryApi {
    this._transactionHistory =
      this._transactionHistory ?? new TransactionHistoryApi(this);
    return this._transactionHistory;
  }

  /** Controller for the Transaction Tokens endpoints. */
  public get transactionTokens(): TransactionTokensApi {
    this._transactionTokens =
      this._transactionTokens ?? new TransactionTokensApi(this);
    return this._transactionTokens;
  }

  /** Controller for the Webhooks endpoints. */
  public get webhooks(): WebhooksApi {
    this._webhooks = this._webhooks ?? new WebhooksApi(this);
    return this._webhooks;
  }

  /**
   * Retrieves a charge without being given a store id.
   *
   * `/stores/{storeId}/charges/{id}` needs a store, which callers would
   * otherwise have to persist alongside every charge id — but a store-level app
   * token already carries one, so this reads it from the configured token and
   * then behaves exactly like {@link ChargesApi.getCharge}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built. With a merchant-level token, resolve the store yourself via
   * {@link Client.stores} and call {@link ChargesApi.getCharge} with it.
   *
   * @param chargeId        The unique identifier of the charge.
   * @param polling         If true, instructs the API to internally poll the
   *                        charge status until it leaves 'pending'.
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getCharge(
    chargeId: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = requireStoreId(
      this.getCurrentStoreId(),
      'getCharge(chargeId)',
      'getCharge(storeId, chargeId) on ChargesApi'
    );
    return this.charges.getCharge(storeId, chargeId, polling, requestOptions);
  }



  // ── Store-scoped convenience calls ────────────────────────────────────────
  //
  // Each reads the store id from the configured app token and then delegates to
  // the controller method that takes one, forwarding every remaining argument
  // unchanged. They exist so a merchant never has to persist a store id
  // alongside every charge, refund, cancel or subscription id.
  //
  // `getCharge(chargeId)` above was the first of these; these follow its shape
  // exactly — same names as the controller methods, guard before controller,
  // response returned untouched.

  /**
   * The store id this client's app token was issued for, or a thrown error.
   *
   * Every shortcut below funnels through here so that the guard — and with it
   * the rule that the credential and its claims never reach a message — has a
   * single call site per client, and so each shortcut stays two readable lines.
   *
   * @param shortcut  This shortcut's own signature, named in the error.
   * @param explicit  The explicit-store call to fall back to.
   */
  private requireStore(shortcut: string, explicit: string): string {
    return requireStoreId(this.getCurrentStoreId(), shortcut, explicit);
  }

  /**
   * Lists a charge's refunds without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link RefundsApi.listRefunds}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listRefunds(
    chargeId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    metadata?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<RefundList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listRefunds(chargeId)',
      'listRefunds(storeId, chargeId) on RefundsApi'
    );
    return this.refunds.listRefunds(
      storeId,
      chargeId,
      limit,
      cursor,
      cursorDirection,
      metadata,
      requestOptions
    );
  }

  /**
   * Refunds a charge without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link RefundsApi.createRefund}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async createRefund(
    chargeId: string,
    body: RefundCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'createRefund(chargeId, body)',
      'createRefund(storeId, chargeId, body) on RefundsApi'
    );
    return this.refunds.createRefund(
      storeId,
      chargeId,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Retrieves a refund without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link RefundsApi.getRefund}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getRefund(
    chargeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getRefund(chargeId, id)',
      'getRefund(storeId, chargeId, id) on RefundsApi'
    );
    return this.refunds.getRefund(
      storeId,
      chargeId,
      id,
      polling,
      requestOptions
    );
  }

  /**
   * Updates a refund without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link RefundsApi.updateRefund}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateRefund(
    chargeId: string,
    id: string,
    body: RefundUpdateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateRefund(chargeId, id, body)',
      'updateRefund(storeId, chargeId, id, body) on RefundsApi'
    );
    return this.refunds.updateRefund(
      storeId,
      chargeId,
      id,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Polls a refund to a final status without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link RefundsApi.pollRefund}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async pollRefund(
    chargeId: string,
    id: string,
    maxAttempts?: number,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Refund>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'pollRefund(chargeId, id)',
      'pollRefund(storeId, chargeId, id) on RefundsApi'
    );
    return this.refunds.pollRefund(
      storeId,
      chargeId,
      id,
      maxAttempts,
      requestOptions
    );
  }

  /**
   * Lists a charge's cancels without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link CancelsApi.listCancels}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listCancels(
    chargeId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CancelList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listCancels(chargeId)',
      'listCancels(storeId, chargeId) on CancelsApi'
    );
    return this.cancels.listCancels(
      storeId,
      chargeId,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Cancels a charge without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link CancelsApi.createCancel}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async createCancel(
    chargeId: string,
    idempotencyKey?: string,
    body?: CancelCreateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'createCancel(chargeId)',
      'createCancel(storeId, chargeId) on CancelsApi'
    );
    return this.cancels.createCancel(
      storeId,
      chargeId,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Retrieves a cancel without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link CancelsApi.getCancel}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getCancel(
    chargeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getCancel(chargeId, id)',
      'getCancel(storeId, chargeId, id) on CancelsApi'
    );
    return this.cancels.getCancel(
      storeId,
      chargeId,
      id,
      polling,
      requestOptions
    );
  }

  /**
   * Updates a cancel without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link CancelsApi.updateCancel}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateCancel(
    chargeId: string,
    id: string,
    body: CancelUpdateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateCancel(chargeId, id, body)',
      'updateCancel(storeId, chargeId, id, body) on CancelsApi'
    );
    return this.cancels.updateCancel(
      storeId,
      chargeId,
      id,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Polls a cancel to a final status without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link CancelsApi.pollCancel}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async pollCancel(
    chargeId: string,
    id: string,
    maxAttempts?: number,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Cancel>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'pollCancel(chargeId, id)',
      'pollCancel(storeId, chargeId, id) on CancelsApi'
    );
    return this.cancels.pollCancel(
      storeId,
      chargeId,
      id,
      maxAttempts,
      requestOptions
    );
  }

  /**
   * Lists the store's subscriptions without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.listStoreSubscriptions}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listStoreSubscriptions(
    search?: string,
    status?: SubscriptionStatus,
    mode?: ChargeMode,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listStoreSubscriptions()',
      'listStoreSubscriptions(storeId) on SubscriptionsApi'
    );
    return this.subscriptions.listStoreSubscriptions(
      storeId,
      search,
      status,
      mode,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Simulates a subscription plan for the store without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.simulateStoreSubscriptionPlan}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async simulateStoreSubscriptionPlan(
    idempotencyKey?: string,
    body?: SubscriptionSimulationRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionSimulationPayment[]>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'simulateStoreSubscriptionPlan()',
      'simulateStoreSubscriptionPlan(storeId) on SubscriptionsApi'
    );
    return this.subscriptions.simulateStoreSubscriptionPlan(
      storeId,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Retrieves a subscription without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.getSubscription}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getSubscription(
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getSubscription(id)',
      'getSubscription(storeId, id) on SubscriptionsApi'
    );
    return this.subscriptions.getSubscription(
      storeId,
      id,
      polling,
      requestOptions
    );
  }

  /**
   * Updates a subscription without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.updateSubscription}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateSubscription(
    id: string,
    idempotencyKey?: string,
    body?: SubscriptionUpdateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateSubscription(id)',
      'updateSubscription(storeId, id) on SubscriptionsApi'
    );
    return this.subscriptions.updateSubscription(
      storeId,
      id,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Cancels a subscription without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.cancelSubscription}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async cancelSubscription(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<void>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'cancelSubscription(id)',
      'cancelSubscription(storeId, id) on SubscriptionsApi'
    );
    return this.subscriptions.cancelSubscription(storeId, id, requestOptions);
  }

  /**
   * Lists a subscription's payments without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.listSubscriptionPayments}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listSubscriptionPayments(
    subscriptionId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionPaymentList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listSubscriptionPayments(subscriptionId)',
      'listSubscriptionPayments(storeId, subscriptionId) on SubscriptionsApi'
    );
    return this.subscriptions.listSubscriptionPayments(
      storeId,
      subscriptionId,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Retrieves one subscription payment without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.getSubscriptionPayment}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getSubscriptionPayment(
    subscriptionId: string,
    paymentId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionPayment>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getSubscriptionPayment(subscriptionId, paymentId)',
      'getSubscriptionPayment(storeId, subscriptionId, paymentId) on SubscriptionsApi'
    );
    return this.subscriptions.getSubscriptionPayment(
      storeId,
      subscriptionId,
      paymentId,
      requestOptions
    );
  }

  /**
   * Updates one subscription payment without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.updateSubscriptionPayment}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateSubscriptionPayment(
    subscriptionId: string,
    paymentId: string,
    body: SubscriptionPatchPaymentRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SubscriptionPayment>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateSubscriptionPayment(subscriptionId, paymentId, body)',
      'updateSubscriptionPayment(storeId, subscriptionId, paymentId, body) on SubscriptionsApi'
    );
    return this.subscriptions.updateSubscriptionPayment(
      storeId,
      subscriptionId,
      paymentId,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Retrieves a subscription's latest charge without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.getSubscriptionLatestCharge}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getSubscriptionLatestCharge(
    subscriptionId: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getSubscriptionLatestCharge(subscriptionId)',
      'getSubscriptionLatestCharge(storeId, subscriptionId) on SubscriptionsApi'
    );
    return this.subscriptions.getSubscriptionLatestCharge(
      storeId,
      subscriptionId,
      requestOptions
    );
  }

  /**
   * Lists a subscription's charges without being given a merchant or store id.
   *
   * The one shortcut whose endpoint is scoped by both ids — and both are in the
   * app token, so neither has to be passed. It otherwise behaves exactly like
   * {@link SubscriptionsApi.listSubscriptionCharges}.
   *
   * The merchant is checked first. Every app token carries a `merchant_id`, so
   * that guard fires only for a token that could not be decoded at all; the
   * store guard is the one a merchant-level token trips.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listSubscriptionCharges(
    subscriptionId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ChargeList>> {
    const shortcut = 'listSubscriptionCharges(subscriptionId)';
    const explicit =
      'listSubscriptionCharges(merchantId, storeId, subscriptionId) on ' +
      'SubscriptionsApi';
    // Both guards run before the controller is touched, so neither a missing
    // merchant nor a missing store can reach the request path.
    const merchantId = requireMerchantId(
      this.getCurrentMerchantId(),
      shortcut,
      explicit
    );
    const storeId = this.requireStore(shortcut, explicit);
    return this.subscriptions.listSubscriptionCharges(
      merchantId,
      storeId,
      subscriptionId,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Lists the charges for one subscription payment without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.listChargesForSubscriptionPayment}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listChargesForSubscriptionPayment(
    subscriptionId: string,
    paymentId: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ChargeList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listChargesForSubscriptionPayment(subscriptionId, paymentId)',
      'listChargesForSubscriptionPayment(storeId, subscriptionId, paymentId) on SubscriptionsApi'
    );
    return this.subscriptions.listChargesForSubscriptionPayment(
      storeId,
      subscriptionId,
      paymentId,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Suspends a subscription without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.suspendSubscription}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async suspendSubscription(
    subscriptionId: string,
    idempotencyKey?: string,
    body?: SubscriptionSuspendRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'suspendSubscription(subscriptionId)',
      'suspendSubscription(storeId, subscriptionId) on SubscriptionsApi'
    );
    return this.subscriptions.suspendSubscription(
      storeId,
      subscriptionId,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Resumes a suspended subscription without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.unsuspendSubscription}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async unsuspendSubscription(
    subscriptionId: string,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'unsuspendSubscription(subscriptionId)',
      'unsuspendSubscription(storeId, subscriptionId) on SubscriptionsApi'
    );
    return this.subscriptions.unsuspendSubscription(
      storeId,
      subscriptionId,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Swaps the transaction token behind a subscription without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.updateSubscriptionToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateSubscriptionToken(
    subscriptionId: string,
    body: SubscriptionPatchTokenRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateSubscriptionToken(subscriptionId, body)',
      'updateSubscriptionToken(storeId, subscriptionId, body) on SubscriptionsApi'
    );
    return this.subscriptions.updateSubscriptionToken(
      storeId,
      subscriptionId,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Polls a subscription until it leaves 'unverified', without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link SubscriptionsApi.pollSubscription}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async pollSubscription(
    id: string,
    maxAttempts?: number,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Subscription>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'pollSubscription(id)',
      'pollSubscription(storeId, id) on SubscriptionsApi'
    );
    return this.subscriptions.pollSubscription(
      storeId,
      id,
      maxAttempts,
      requestOptions
    );
  }

  /**
   * Polls a charge out of its current status without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.pollCharge}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async pollCharge(
    chargeId: string,
    maxAttempts?: number,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'pollCharge(chargeId)',
      'pollCharge(storeId, chargeId) on ChargesApi'
    );
    return this.charges.pollCharge(
      storeId,
      chargeId,
      maxAttempts,
      requestOptions
    );
  }


  /**
   * Lists the store's charges without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.listStoreCharges}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listStoreCharges(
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
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listStoreCharges()',
      'listStoreCharges(storeId) on ChargesApi'
    );
    return this.charges.listStoreCharges(
      storeId,
      limit,
      cursor,
      cursorDirection,
      lastFour,
      name,
      expMonth,
      expYear,
      from,
      to,
      email,
      phone,
      amountFrom,
      amountTo,
      currency,
      mode,
      metadata,
      transactionTokenId,
      requestOptions
    );
  }

  /**
   * Updates a charge without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.updateCharge}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateCharge(
    id: string,
    idempotencyKey?: string,
    body?: ChargeUpdateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Charge>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateCharge(id)',
      'updateCharge(storeId, id) on ChargesApi'
    );
    return this.charges.updateCharge(
      storeId,
      id,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Captures an authorized charge without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.captureCharge}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async captureCharge(
    id: string,
    idempotencyKey?: string,
    body?: ChargeCaptureRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<unknown | undefined>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'captureCharge(id)',
      'captureCharge(storeId, id) on ChargesApi'
    );
    return this.charges.captureCharge(
      storeId,
      id,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Retrieves a charge's issuer token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.getChargeIssuerToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getChargeIssuerToken(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<IssuerToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getChargeIssuerToken(id)',
      'getChargeIssuerToken(storeId, id) on ChargesApi'
    );
    return this.charges.getChargeIssuerToken(storeId, id, requestOptions);
  }

  /**
   * Retrieves a charge's 3-D Secure issuer token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.getChargeThreeDsIssuerToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getChargeThreeDsIssuerToken(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ThreeDsIssuerToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getChargeThreeDsIssuerToken(id)',
      'getChargeThreeDsIssuerToken(storeId, id) on ChargesApi'
    );
    return this.charges.getChargeThreeDsIssuerToken(
      storeId,
      id,
      requestOptions
    );
  }

  /**
   * Lists a charge's bank transfer ledgers without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.listBankTransferLedgers}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listBankTransferLedgers(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<BankTransferLedgerList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listBankTransferLedgers(id)',
      'listBankTransferLedgers(storeId, id) on ChargesApi'
    );
    return this.charges.listBankTransferLedgers(storeId, id, requestOptions);
  }

  /**
   * Files a customs declaration for a charge without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.createCustomsDeclaration}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async createCustomsDeclaration(
    chargeId: string,
    body: CustomsDeclarationCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CustomsDeclarationWebhookData>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'createCustomsDeclaration(chargeId, body)',
      'createCustomsDeclaration(storeId, chargeId, body) on ChargesApi'
    );
    return this.charges.createCustomsDeclaration(
      storeId,
      chargeId,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Retrieves a customs declaration without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.getCustomsDeclaration}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getCustomsDeclaration(
    chargeId: string,
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CustomsDeclarationWebhookData>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getCustomsDeclaration(chargeId, id)',
      'getCustomsDeclaration(storeId, chargeId, id) on ChargesApi'
    );
    return this.charges.getCustomsDeclaration(
      storeId,
      chargeId,
      id,
      polling,
      requestOptions
    );
  }

  /**
   * Updates a customs declaration without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link ChargesApi.patchCustomsDeclaration}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async patchCustomsDeclaration(
    chargeId: string,
    id: string,
    body: CustomsDeclarationPatchRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CustomsDeclarationWebhookData>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'patchCustomsDeclaration(chargeId, id, body)',
      'patchCustomsDeclaration(storeId, chargeId, id, body) on ChargesApi'
    );
    return this.charges.patchCustomsDeclaration(
      storeId,
      chargeId,
      id,
      body,
      idempotencyKey,
      requestOptions
    );
  }


  /**
   * Lists the store's transaction tokens without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.listStoreTransactionTokens}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listStoreTransactionTokens(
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
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listStoreTransactionTokens()',
      'listStoreTransactionTokens(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.listStoreTransactionTokens(
      storeId,
      search,
      customerId,
      type,
      mode,
      active,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Retrieves a transaction token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.getTransactionToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getTransactionToken(
    id: string,
    polling?: boolean,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getTransactionToken(id)',
      'getTransactionToken(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.getTransactionToken(
      storeId,
      id,
      polling,
      requestOptions
    );
  }

  /**
   * Updates a transaction token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.updateTransactionToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateTransactionToken(
    id: string,
    idempotencyKey?: string,
    body?: TransactionTokenUpdateRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateTransactionToken(id)',
      'updateTransactionToken(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.updateTransactionToken(
      storeId,
      id,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Deletes a transaction token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.deleteTransactionToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async deleteTransactionToken(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<void>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'deleteTransactionToken(id)',
      'deleteTransactionToken(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.deleteTransactionToken(
      storeId,
      id,
      requestOptions
    );
  }

  /**
   * Enables 3-D Secure on a transaction token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.enableTokenThreeDs}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async enableTokenThreeDs(
    id: string,
    idempotencyKey?: string,
    body?: EnableTokenThreeDsRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'enableTokenThreeDs(id)',
      'enableTokenThreeDs(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.enableTokenThreeDs(
      storeId,
      id,
      idempotencyKey,
      body,
      requestOptions
    );
  }

  /**
   * Disables 3-D Secure on a transaction token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.disableTokenThreeDs}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async disableTokenThreeDs(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<TransactionToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'disableTokenThreeDs(id)',
      'disableTokenThreeDs(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.disableTokenThreeDs(
      storeId,
      id,
      requestOptions
    );
  }

  /**
   * Retrieves a token's 3-D Secure issuer token without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionTokensApi.getTokenThreeDsIssuerToken}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getTokenThreeDsIssuerToken(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ThreeDsIssuerToken>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getTokenThreeDsIssuerToken(id)',
      'getTokenThreeDsIssuerToken(storeId, …) on TransactionTokensApi'
    );
    return this.transactionTokens.getTokenThreeDsIssuerToken(
      storeId,
      id,
      requestOptions
    );
  }

  /**
   * Lists the store's webhooks without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link WebhooksApi.listWebhooks}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listWebhooks(
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    active?: WebhookActiveFilter,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<WebhookList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listWebhooks()',
      'listWebhooks(storeId, …) on WebhooksApi'
    );
    return this.webhooks.listWebhooks(
      storeId,
      limit,
      cursor,
      cursorDirection,
      active,
      requestOptions
    );
  }

  /**
   * Creates a webhook without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link WebhooksApi.createWebhook}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async createWebhook(
    body: WebhookCreateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Webhook>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'createWebhook(body)',
      'createWebhook(storeId, …) on WebhooksApi'
    );
    return this.webhooks.createWebhook(
      storeId,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Retrieves a webhook without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link WebhooksApi.getWebhook}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async getWebhook(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Webhook>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'getWebhook(id)',
      'getWebhook(storeId, …) on WebhooksApi'
    );
    return this.webhooks.getWebhook(storeId, id, requestOptions);
  }

  /**
   * Updates a webhook without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link WebhooksApi.updateWebhook}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async updateWebhook(
    id: string,
    body: WebhookUpdateRequest,
    idempotencyKey?: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<Webhook>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'updateWebhook(id, body)',
      'updateWebhook(storeId, …) on WebhooksApi'
    );
    return this.webhooks.updateWebhook(
      storeId,
      id,
      body,
      idempotencyKey,
      requestOptions
    );
  }

  /**
   * Deletes a webhook without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link WebhooksApi.deleteWebhook}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async deleteWebhook(
    id: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<void>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'deleteWebhook(id)',
      'deleteWebhook(storeId, …) on WebhooksApi'
    );
    return this.webhooks.deleteWebhook(storeId, id, requestOptions);
  }

  /**
   * Lists a webhook's events without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link WebhooksApi.listWebhookEvents}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listWebhookEvents(
    id: string,
    limit?: number,
    cursor?: string,
    cursorDirection?: CursorDirectionQuery,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<WebhookEventList>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listWebhookEvents(id)',
      'listWebhookEvents(storeId, …) on WebhooksApi'
    );
    return this.webhooks.listWebhookEvents(
      storeId,
      id,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Lists the store's transaction history without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link TransactionHistoryApi.listStoreTransactionHistory}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async listStoreTransactionHistory(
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
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'listStoreTransactionHistory()',
      'listStoreTransactionHistory(storeId, …) on TransactionHistoryApi'
    );
    return this.transactionHistory.listStoreTransactionHistory(
      storeId,
      mode,
      shortId,
      from,
      to,
      status,
      type,
      search,
      email,
      id,
      metadata,
      cardExp,
      cardLastFour,
      cardholder,
      cardBrand,
      brand,
      brands,
      currency,
      serviceProvider,
      serviceProviders,
      gatewayTransactionId,
      bankTransferPaymentStatuses,
      bankTransferLatestDepositDateFrom,
      bankTransferLatestDepositDateTo,
      limit,
      cursor,
      cursorDirection,
      requestOptions
    );
  }

  /**
   * Creates a customer id for the store without being given a store id.
   *
   * The endpoint is scoped to a store, which callers would otherwise have to
   * persist — but a store-level app token already carries one, so this reads it
   * from the configured token and then behaves exactly like
   * {@link StoresApi.createCustomerId}.
   *
   * Rejects when the configured token carries no `store_id` claim — a
   * merchant-level token, or none at all. That check runs before any request is
   * built.
   *
   * @param requestOptions  Per-request options, as on the controller.
   * @return Response from the API call.
   */
  public async createCustomerId(
    body: CreateCustomerIdRequest,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<CreateCustomerIdResponse>> {
    // Guard first, controller second: nothing is allocated and no request is
    // built until a store id is known to exist.
    const storeId = this.requireStore(
      'createCustomerId(body)',
      'createCustomerId(storeId, …) on StoresApi'
    );
    return this.stores.createCustomerId(storeId, body, requestOptions);
  }

  /**
   * Clone this client and override given configuration options
   */
  public withConfiguration(config: Partial<Configuration>) {
    return new Client({ ...this._config, ...config });
  }

  /**
   * Create a client instance from a JSON configuration string
   * @param jsonConfig - JSON string containing the configuration
   * @returns A new Client instance
   */
  public static fromJsonConfig(jsonConfig: string): Client {
    return new Client(Configuration.fromJsonConfig(jsonConfig));
  }

  /**
   * Create a client instance from environment variables
   * @param envVariables - Optional object containing environment variables
   * @returns A new Client instance
   */
  public static fromEnvironment(
    envVariables?: Record<string, string | undefined>
  ): Client {
    return new Client(
      Configuration.fromEnvironment(envVariables || process.env)
    );
  }
}

function createHttpClientAdapter(client: HttpClient): HttpClientInterface {
  return async (request, requestOptions) => {
    return await client.executeRequest(request, requestOptions);
  };
}

function getBaseUri(server: Server = 'default', config: Configuration): string {
  if (config.environment === Environment.Production) {
    if (server === 'default') {
      return pathTemplate`${new SkipEncode(config.baseUrl)}`;
    }
    if (server === 'directDebit') {
      return pathTemplate`${new SkipEncode(config.directDebitBaseUrl)}`;
    }
  }
  throw new Error('Could not get Base URL. Invalid environment or server.');
}

function createRequestHandlerFactory(
  baseUrlProvider: (server?: Server) => string,
  authProvider: AuthenticatorInterface<AuthParams>,
  httpClient: HttpClient,
  addons: ((rb: SdkRequestBuilder) => void)[],
  retryConfig: RetryConfiguration,
  loggingOptions: LoggingOptions
): SdkRequestBuilderFactory {
  const requestBuilderFactory = createRequestBuilderFactory(
    createHttpClientAdapter(httpClient),
    baseUrlProvider,
    ApiError,
    authProvider,
    retryConfig,
    undefined,
    new ApiLogger(loggingOptions)
  );

  return tap(requestBuilderFactory, ...addons);
}

function tap(
  requestBuilderFactory: SdkRequestBuilderFactory,
  ...callback: ((requestBuilder: SdkRequestBuilder) => void)[]
): SdkRequestBuilderFactory {
  return (...args) => {
    const requestBuilder = requestBuilderFactory(...args);
    callback.forEach((c) => c(requestBuilder));
    return requestBuilder;
  };
}

function withErrorHandlers(rb: SdkRequestBuilder) {
  rb.defaultToError(ApiError);
}

function withUserAgent(userAgent: string) {
  return (rb: SdkRequestBuilder) => {
    rb.interceptRequest((request) => {
      const headers = request.headers ?? {};
      setHeader(headers, 'user-agent', userAgent);
      return { ...request, headers };
    });
  };
}

function withAuthenticationByDefault(rb: SdkRequestBuilder) {
  rb.authenticate([{ jwtToken: true }]);
}
