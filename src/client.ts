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
import { Charge } from './models/charge.js';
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
      'TypeScript-SDK/1.2.2 (OS: {os-info}, Engine: {engine}/{engine-version})'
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
    const storeId = requireStoreId(this.getCurrentStoreId());
    return this.charges.getCharge(storeId, chargeId, polling, requestOptions);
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
