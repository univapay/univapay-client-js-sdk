/**
 * Custom test (not auto-generated): pins the store-scoped convenience calls on
 * `Client` for Refunds, Cancels and Subscriptions — the shortcuts that read the
 * store id from the configured App Token instead of making the caller pass (and
 * persist) one.
 *
 * `client.getCharge(chargeId)` was the first of these and has its own file,
 * `clientGetCharge.test.ts`, which spells out the contract in prose. This file
 * holds that same contract to the other fifty shortcuts, and is written as
 * one table rather than twenty-six near-identical describe blocks so that a new
 * shortcut is one row, and so that no shortcut can quietly be given weaker
 * coverage than its neighbours.
 *
 * Two things are being guarded, exactly as in `clientGetCharge.test.ts`.
 *
 * First, the *guard*: when the configured token carries no usable `store_id`,
 * the call must fail before a request is built. Interpolating a missing id
 * would send `/stores/null/...` — a confusing 4xx instead of a clear
 * client-side error — so the failure cases assert not just the throw but that
 * the controller was never reached.
 *
 * Second, the *delegation*: on the happy path each shortcut must behave exactly
 * like its controller counterpart, forwarding every argument in order and
 * returning the response untouched. Anything else and a shortcut becomes a
 * second, subtly different way to move (or stop) money.
 *
 * `listSubscriptionCharges` is the one shortcut whose endpoint is scoped by
 * both a merchant and a store, so it is the only one that resolves two ids and
 * the only one with a merchant-guard case of its own.
 *
 * Everything is synthetic and offline — no network, no environment, no real
 * credential. Note that the SDK test harness injects
 * `UNIVAPAY_CLIENT_SDK_JWT_TOKEN=test-jwt`, which is not a JWT at all, so a test
 * resting on the shared `testClient` would silently exercise only the failure
 * path. Hence the locally built clients below.
 *
 * Six more SDKs are expected to mirror this contract; keep the table intact
 * when porting.
 */

import {
  ApiError,
  CreateCustomerIdRequest,
  EnableTokenThreeDsRequest,
  TransactionTokenUpdateRequest,
  WebhookCreateRequest,
  WebhookUpdateRequest,
  CancelCreateRequest,
  ChargeCaptureRequest,
  ChargeUpdateRequest,
  CustomsDeclarationCreateRequest,
  CustomsDeclarationPatchRequest,
  ModeQuery,
  CancelsApi,
  CancelUpdateRequest,
  ChargeMode,
  ChargesApi,
  Client,
  CursorDirectionQuery,
  RefundCreateRequest,
  RefundsApi,
  RefundUpdateRequest,
  SubscriptionPatchPaymentRequest,
  SubscriptionPatchTokenRequest,
  SubscriptionSimulationRequest,
  StoresApi,
  SubscriptionsApi,
  SubscriptionStatus,
  SubscriptionSuspendRequest,
  SubscriptionUpdateRequest,
  TransactionHistoryApi,
  TransactionTokensApi,
  WebhooksApi,
} from '../src';
import type { ApiResponse, RequestOptions } from '../src/core';

const MERCHANT_ID = '11ec8e24-0ecf-2c5a-923c-331b915dc311';
const STORE_ID = '11ec8e24-b133-6c68-b54d-971717202e9b';
const CHARGE_ID = '11ec8e24-c5f5-6f2e-b9b0-1f4d3c6a9e10';
const REFUND_ID = '11ec8e24-d1a0-7b3f-8c21-2e5f4d7b0a22';
const CANCEL_ID = '11ec8e24-e2b1-8c40-9d32-3f605e8c1b33';
const SUBSCRIPTION_ID = '11ec8e24-f3c2-9d51-ae43-406f1f9d2c44';
const PAYMENT_ID = '11ec8e24-04d3-ae62-bf54-5170209e3d55';

/** Builds a JWT carrying `claims`. Header and signature are inert — nothing verifies them. */
function jwt(claims: unknown): string {
  const header = Buffer.from('{"alg":"HS256","typ":"JWT"}').toString(
    'base64url'
  );
  const payload = Buffer.from(JSON.stringify(claims)).toString('base64url');
  return `${header}.${payload}.c2ln`;
}

const STORE_TOKEN = jwt({ merchant_id: MERCHANT_ID, store_id: STORE_ID });
const MERCHANT_TOKEN = jwt({ merchant_id: MERCHANT_ID });
/** A store scope with no merchant — only `listSubscriptionCharges` can notice. */
const STORE_ONLY_TOKEN = jwt({ store_id: STORE_ID });

const clientWith = (jwtToken: string) =>
  new Client({
    bearerAuthCredentials: { secretKey: 'not-a-real-secret', jwtToken },
  });

/** Stands in for a real API response; identity is what the delegation test checks. */
const RESPONSE = {
  statusCode: 200,
  headers: {},
  result: {},
  body: '',
} as ApiResponse<unknown>;

// Distinct sentinel values per parameter, so a shortcut that forwards its
// arguments in the wrong order fails instead of coincidentally matching.
const LIMIT = 20;
const CURSOR = 'cursor-1';
const DIRECTION = CursorDirectionQuery.Desc;
const METADATA = 'metadata-query';
const SEARCH = 'search-term';
const IDEMPOTENCY_KEY = 'idempotency-key-1';
const MAX_ATTEMPTS = 3;
const OPTIONS: RequestOptions = { abortSignal: new AbortController().signal };

const CHARGE_PATCH = {} as ChargeUpdateRequest;
const CAPTURE_BODY = {} as ChargeCaptureRequest;
const CUSTOMS_BODY = {} as CustomsDeclarationCreateRequest;
const CUSTOMS_PATCH = {} as CustomsDeclarationPatchRequest;
const CUSTOMS_ID = '11ec8e24-15e4-bf73-c065-628131af4e66';
const TOKEN_ID = '11ec8e24-26f5-c084-d176-739242b05f77';
const WEBHOOK_ID = '11ec8e24-3706-d195-e287-84a353c16088';
const CUSTOMER_ID = 'customer-1';
const EMAIL = 'merchant@example.com';
const BODY_OBJ = {} as never;
const REFUND_BODY = {} as RefundCreateRequest;
const REFUND_PATCH = {} as RefundUpdateRequest;
const CANCEL_BODY = {} as CancelCreateRequest;
const CANCEL_PATCH = {} as CancelUpdateRequest;
const SUBSCRIPTION_PATCH = {} as SubscriptionUpdateRequest;
const SIMULATION_BODY = {} as SubscriptionSimulationRequest;
const PAYMENT_PATCH = {} as SubscriptionPatchPaymentRequest;
const TOKEN_PATCH = {} as SubscriptionPatchTokenRequest;
const SUSPEND_BODY = {} as SubscriptionSuspendRequest;

type ControllerName =
  | 'charges'
  | 'cancels'
  | 'refunds'
  | 'subscriptions'
  | 'transactionTokens'
  | 'webhooks'
  | 'transactionHistory'
  | 'stores';

const PROTOTYPES: Record<ControllerName, object> = {
  charges: ChargesApi.prototype,
  cancels: CancelsApi.prototype,
  refunds: RefundsApi.prototype,
  subscriptions: SubscriptionsApi.prototype,
  transactionTokens: TransactionTokensApi.prototype,
  webhooks: WebhooksApi.prototype,
  transactionHistory: TransactionHistoryApi.prototype,
  stores: StoresApi.prototype,
};

type Shortcut = {
  /** The shortcut's own name, used as the test label. */
  label: string;
  /** Which controller accessor on the client it must delegate through. */
  controller: ControllerName;
  /** The controller method it must call. */
  method: string;
  /** Invokes the shortcut with the sentinel arguments above. */
  call: (client: Client) => Promise<unknown>;
  /** Exactly what the controller method must receive, in order. */
  expected: unknown[];
};

/**
 * Every store-scoped shortcut, with the controller call it must produce.
 *
 * `expected` always begins with `STORE_ID` — the id the shortcut resolved from
 * the token and the caller never passed — except `listSubscriptionCharges`,
 * whose endpoint is scoped by merchant *and* store.
 */
const SHORTCUTS: Shortcut[] = [
  // ── Refunds ───────────────────────────────────────────────────────────────
  {
    label: 'listRefunds',
    controller: 'refunds',
    method: 'listRefunds',
    call: (c) =>
      c.listRefunds(CHARGE_ID, LIMIT, CURSOR, DIRECTION, METADATA, OPTIONS),
    expected: [
      STORE_ID,
      CHARGE_ID,
      LIMIT,
      CURSOR,
      DIRECTION,
      METADATA,
      OPTIONS,
    ],
  },
  {
    label: 'createRefund',
    controller: 'refunds',
    method: 'createRefund',
    call: (c) =>
      c.createRefund(CHARGE_ID, REFUND_BODY, IDEMPOTENCY_KEY, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, REFUND_BODY, IDEMPOTENCY_KEY, OPTIONS],
  },
  {
    label: 'getRefund',
    controller: 'refunds',
    method: 'getRefund',
    call: (c) => c.getRefund(CHARGE_ID, REFUND_ID, true, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, REFUND_ID, true, OPTIONS],
  },
  {
    label: 'updateRefund',
    controller: 'refunds',
    method: 'updateRefund',
    call: (c) =>
      c.updateRefund(
        CHARGE_ID,
        REFUND_ID,
        REFUND_PATCH,
        IDEMPOTENCY_KEY,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      CHARGE_ID,
      REFUND_ID,
      REFUND_PATCH,
      IDEMPOTENCY_KEY,
      OPTIONS,
    ],
  },
  {
    label: 'pollRefund',
    controller: 'refunds',
    method: 'pollRefund',
    call: (c) => c.pollRefund(CHARGE_ID, REFUND_ID, MAX_ATTEMPTS, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, REFUND_ID, MAX_ATTEMPTS, OPTIONS],
  },

  // ── Cancels ───────────────────────────────────────────────────────────────
  {
    label: 'listCancels',
    controller: 'cancels',
    method: 'listCancels',
    call: (c) => c.listCancels(CHARGE_ID, LIMIT, CURSOR, DIRECTION, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, LIMIT, CURSOR, DIRECTION, OPTIONS],
  },
  {
    label: 'createCancel',
    controller: 'cancels',
    method: 'createCancel',
    call: (c) =>
      c.createCancel(CHARGE_ID, IDEMPOTENCY_KEY, CANCEL_BODY, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, IDEMPOTENCY_KEY, CANCEL_BODY, OPTIONS],
  },
  {
    label: 'getCancel',
    controller: 'cancels',
    method: 'getCancel',
    call: (c) => c.getCancel(CHARGE_ID, CANCEL_ID, true, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, CANCEL_ID, true, OPTIONS],
  },
  {
    label: 'updateCancel',
    controller: 'cancels',
    method: 'updateCancel',
    call: (c) =>
      c.updateCancel(
        CHARGE_ID,
        CANCEL_ID,
        CANCEL_PATCH,
        IDEMPOTENCY_KEY,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      CHARGE_ID,
      CANCEL_ID,
      CANCEL_PATCH,
      IDEMPOTENCY_KEY,
      OPTIONS,
    ],
  },
  {
    label: 'pollCancel',
    controller: 'cancels',
    method: 'pollCancel',
    call: (c) => c.pollCancel(CHARGE_ID, CANCEL_ID, MAX_ATTEMPTS, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, CANCEL_ID, MAX_ATTEMPTS, OPTIONS],
  },

  // ── Subscriptions ─────────────────────────────────────────────────────────
  {
    label: 'listStoreSubscriptions',
    controller: 'subscriptions',
    method: 'listStoreSubscriptions',
    call: (c) =>
      c.listStoreSubscriptions(
        SEARCH,
        SubscriptionStatus.Current,
        ChargeMode.Test,
        LIMIT,
        CURSOR,
        DIRECTION,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      SEARCH,
      SubscriptionStatus.Current,
      ChargeMode.Test,
      LIMIT,
      CURSOR,
      DIRECTION,
      OPTIONS,
    ],
  },
  {
    label: 'simulateStoreSubscriptionPlan',
    controller: 'subscriptions',
    method: 'simulateStoreSubscriptionPlan',
    call: (c) =>
      c.simulateStoreSubscriptionPlan(
        IDEMPOTENCY_KEY,
        SIMULATION_BODY,
        OPTIONS
      ),
    expected: [STORE_ID, IDEMPOTENCY_KEY, SIMULATION_BODY, OPTIONS],
  },
  {
    label: 'getSubscription',
    controller: 'subscriptions',
    method: 'getSubscription',
    call: (c) => c.getSubscription(SUBSCRIPTION_ID, true, OPTIONS),
    expected: [STORE_ID, SUBSCRIPTION_ID, true, OPTIONS],
  },
  {
    label: 'updateSubscription',
    controller: 'subscriptions',
    method: 'updateSubscription',
    call: (c) =>
      c.updateSubscription(
        SUBSCRIPTION_ID,
        IDEMPOTENCY_KEY,
        SUBSCRIPTION_PATCH,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      SUBSCRIPTION_ID,
      IDEMPOTENCY_KEY,
      SUBSCRIPTION_PATCH,
      OPTIONS,
    ],
  },
  {
    label: 'cancelSubscription',
    controller: 'subscriptions',
    method: 'cancelSubscription',
    call: (c) => c.cancelSubscription(SUBSCRIPTION_ID, OPTIONS),
    expected: [STORE_ID, SUBSCRIPTION_ID, OPTIONS],
  },
  {
    label: 'listSubscriptionPayments',
    controller: 'subscriptions',
    method: 'listSubscriptionPayments',
    call: (c) =>
      c.listSubscriptionPayments(
        SUBSCRIPTION_ID,
        LIMIT,
        CURSOR,
        DIRECTION,
        OPTIONS
      ),
    expected: [STORE_ID, SUBSCRIPTION_ID, LIMIT, CURSOR, DIRECTION, OPTIONS],
  },
  {
    label: 'getSubscriptionPayment',
    controller: 'subscriptions',
    method: 'getSubscriptionPayment',
    call: (c) => c.getSubscriptionPayment(SUBSCRIPTION_ID, PAYMENT_ID, OPTIONS),
    expected: [STORE_ID, SUBSCRIPTION_ID, PAYMENT_ID, OPTIONS],
  },
  {
    label: 'updateSubscriptionPayment',
    controller: 'subscriptions',
    method: 'updateSubscriptionPayment',
    call: (c) =>
      c.updateSubscriptionPayment(
        SUBSCRIPTION_ID,
        PAYMENT_ID,
        PAYMENT_PATCH,
        IDEMPOTENCY_KEY,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      SUBSCRIPTION_ID,
      PAYMENT_ID,
      PAYMENT_PATCH,
      IDEMPOTENCY_KEY,
      OPTIONS,
    ],
  },
  {
    label: 'getSubscriptionLatestCharge',
    controller: 'subscriptions',
    method: 'getSubscriptionLatestCharge',
    call: (c) => c.getSubscriptionLatestCharge(SUBSCRIPTION_ID, OPTIONS),
    expected: [STORE_ID, SUBSCRIPTION_ID, OPTIONS],
  },
  {
    // The only endpoint scoped by merchant *and* store, so the only shortcut
    // whose expected call starts with a merchant id.
    label: 'listSubscriptionCharges',
    controller: 'subscriptions',
    method: 'listSubscriptionCharges',
    call: (c) =>
      c.listSubscriptionCharges(
        SUBSCRIPTION_ID,
        LIMIT,
        CURSOR,
        DIRECTION,
        OPTIONS
      ),
    expected: [
      MERCHANT_ID,
      STORE_ID,
      SUBSCRIPTION_ID,
      LIMIT,
      CURSOR,
      DIRECTION,
      OPTIONS,
    ],
  },
  {
    label: 'listChargesForSubscriptionPayment',
    controller: 'subscriptions',
    method: 'listChargesForSubscriptionPayment',
    call: (c) =>
      c.listChargesForSubscriptionPayment(
        SUBSCRIPTION_ID,
        PAYMENT_ID,
        LIMIT,
        CURSOR,
        DIRECTION,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      SUBSCRIPTION_ID,
      PAYMENT_ID,
      LIMIT,
      CURSOR,
      DIRECTION,
      OPTIONS,
    ],
  },
  {
    label: 'suspendSubscription',
    controller: 'subscriptions',
    method: 'suspendSubscription',
    call: (c) =>
      c.suspendSubscription(
        SUBSCRIPTION_ID,
        IDEMPOTENCY_KEY,
        SUSPEND_BODY,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      SUBSCRIPTION_ID,
      IDEMPOTENCY_KEY,
      SUSPEND_BODY,
      OPTIONS,
    ],
  },
  {
    label: 'unsuspendSubscription',
    controller: 'subscriptions',
    method: 'unsuspendSubscription',
    call: (c) =>
      c.unsuspendSubscription(SUBSCRIPTION_ID, IDEMPOTENCY_KEY, OPTIONS),
    expected: [STORE_ID, SUBSCRIPTION_ID, IDEMPOTENCY_KEY, OPTIONS],
  },
  {
    label: 'updateSubscriptionToken',
    controller: 'subscriptions',
    method: 'updateSubscriptionToken',
    call: (c) =>
      c.updateSubscriptionToken(
        SUBSCRIPTION_ID,
        TOKEN_PATCH,
        IDEMPOTENCY_KEY,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      SUBSCRIPTION_ID,
      TOKEN_PATCH,
      IDEMPOTENCY_KEY,
      OPTIONS,
    ],
  },
  {
    label: 'pollSubscription',
    controller: 'subscriptions',
    method: 'pollSubscription',
    call: (c) => c.pollSubscription(SUBSCRIPTION_ID, MAX_ATTEMPTS, OPTIONS),
    expected: [STORE_ID, SUBSCRIPTION_ID, MAX_ATTEMPTS, OPTIONS],
  },

  // ── Charges ───────────────────────────────────────────────────────────────
  {
    label: 'listStoreCharges',
    controller: 'charges',
    method: 'listStoreCharges',
    call: (c) =>
      c.listStoreCharges(
        LIMIT,
        CURSOR,
        DIRECTION,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        ModeQuery.Test,
        METADATA,
        undefined,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      LIMIT,
      CURSOR,
      DIRECTION,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      ModeQuery.Test,
      METADATA,
      undefined,
      OPTIONS,
    ],
  },
  {
    label: 'updateCharge',
    controller: 'charges',
    method: 'updateCharge',
    call: (c) => c.updateCharge(CHARGE_ID, IDEMPOTENCY_KEY, CHARGE_PATCH, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, IDEMPOTENCY_KEY, CHARGE_PATCH, OPTIONS],
  },
  {
    label: 'captureCharge',
    controller: 'charges',
    method: 'captureCharge',
    call: (c) => c.captureCharge(CHARGE_ID, IDEMPOTENCY_KEY, CAPTURE_BODY, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, IDEMPOTENCY_KEY, CAPTURE_BODY, OPTIONS],
  },
  {
    label: 'getChargeIssuerToken',
    controller: 'charges',
    method: 'getChargeIssuerToken',
    call: (c) => c.getChargeIssuerToken(CHARGE_ID, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, OPTIONS],
  },
  {
    label: 'getChargeThreeDsIssuerToken',
    controller: 'charges',
    method: 'getChargeThreeDsIssuerToken',
    call: (c) => c.getChargeThreeDsIssuerToken(CHARGE_ID, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, OPTIONS],
  },
  {
    label: 'listBankTransferLedgers',
    controller: 'charges',
    method: 'listBankTransferLedgers',
    call: (c) => c.listBankTransferLedgers(CHARGE_ID, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, OPTIONS],
  },
  {
    label: 'createCustomsDeclaration',
    controller: 'charges',
    method: 'createCustomsDeclaration',
    call: (c) =>
      c.createCustomsDeclaration(CHARGE_ID, CUSTOMS_BODY, IDEMPOTENCY_KEY, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, CUSTOMS_BODY, IDEMPOTENCY_KEY, OPTIONS],
  },
  {
    label: 'getCustomsDeclaration',
    controller: 'charges',
    method: 'getCustomsDeclaration',
    call: (c) => c.getCustomsDeclaration(CHARGE_ID, CUSTOMS_ID, true, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, CUSTOMS_ID, true, OPTIONS],
  },
  {
    label: 'patchCustomsDeclaration',
    controller: 'charges',
    method: 'patchCustomsDeclaration',
    call: (c) =>
      c.patchCustomsDeclaration(
        CHARGE_ID,
        CUSTOMS_ID,
        CUSTOMS_PATCH,
        IDEMPOTENCY_KEY,
        OPTIONS
      ),
    expected: [
      STORE_ID,
      CHARGE_ID,
      CUSTOMS_ID,
      CUSTOMS_PATCH,
      IDEMPOTENCY_KEY,
      OPTIONS,
    ],
  },
  {
    label: 'listStoreTransactionTokens',
    controller: 'transactionTokens',
    method: 'listStoreTransactionTokens',
    call: (c) => c.listStoreTransactionTokens(SEARCH, CUSTOMER_ID, undefined, undefined, undefined, LIMIT, CURSOR, DIRECTION, OPTIONS),
    expected: [STORE_ID, SEARCH, CUSTOMER_ID, undefined, undefined, undefined, LIMIT, CURSOR, DIRECTION, OPTIONS],
  },
  {
    label: 'getTransactionToken',
    controller: 'transactionTokens',
    method: 'getTransactionToken',
    call: (c) => c.getTransactionToken(TOKEN_ID, true, OPTIONS),
    expected: [STORE_ID, TOKEN_ID, true, OPTIONS],
  },
  {
    label: 'updateTransactionToken',
    controller: 'transactionTokens',
    method: 'updateTransactionToken',
    call: (c) => c.updateTransactionToken(TOKEN_ID, IDEMPOTENCY_KEY, BODY_OBJ, OPTIONS),
    expected: [STORE_ID, TOKEN_ID, IDEMPOTENCY_KEY, BODY_OBJ, OPTIONS],
  },
  {
    label: 'deleteTransactionToken',
    controller: 'transactionTokens',
    method: 'deleteTransactionToken',
    call: (c) => c.deleteTransactionToken(TOKEN_ID, OPTIONS),
    expected: [STORE_ID, TOKEN_ID, OPTIONS],
  },
  {
    label: 'enableTokenThreeDs',
    controller: 'transactionTokens',
    method: 'enableTokenThreeDs',
    call: (c) => c.enableTokenThreeDs(TOKEN_ID, IDEMPOTENCY_KEY, BODY_OBJ, OPTIONS),
    expected: [STORE_ID, TOKEN_ID, IDEMPOTENCY_KEY, BODY_OBJ, OPTIONS],
  },
  {
    label: 'disableTokenThreeDs',
    controller: 'transactionTokens',
    method: 'disableTokenThreeDs',
    call: (c) => c.disableTokenThreeDs(TOKEN_ID, OPTIONS),
    expected: [STORE_ID, TOKEN_ID, OPTIONS],
  },
  {
    label: 'getTokenThreeDsIssuerToken',
    controller: 'transactionTokens',
    method: 'getTokenThreeDsIssuerToken',
    call: (c) => c.getTokenThreeDsIssuerToken(TOKEN_ID, OPTIONS),
    expected: [STORE_ID, TOKEN_ID, OPTIONS],
  },
  {
    label: 'listWebhooks',
    controller: 'webhooks',
    method: 'listWebhooks',
    call: (c) => c.listWebhooks(LIMIT, CURSOR, DIRECTION, true, OPTIONS),
    expected: [STORE_ID, LIMIT, CURSOR, DIRECTION, true, OPTIONS],
  },
  {
    label: 'createWebhook',
    controller: 'webhooks',
    method: 'createWebhook',
    call: (c) => c.createWebhook({} as WebhookCreateRequest, IDEMPOTENCY_KEY, OPTIONS),
    expected: [STORE_ID, {} as WebhookCreateRequest, IDEMPOTENCY_KEY, OPTIONS],
  },
  {
    label: 'getWebhook',
    controller: 'webhooks',
    method: 'getWebhook',
    call: (c) => c.getWebhook(WEBHOOK_ID, OPTIONS),
    expected: [STORE_ID, WEBHOOK_ID, OPTIONS],
  },
  {
    label: 'updateWebhook',
    controller: 'webhooks',
    method: 'updateWebhook',
    call: (c) => c.updateWebhook(WEBHOOK_ID, {} as WebhookUpdateRequest, IDEMPOTENCY_KEY, OPTIONS),
    expected: [STORE_ID, WEBHOOK_ID, {} as WebhookUpdateRequest, IDEMPOTENCY_KEY, OPTIONS],
  },
  {
    label: 'deleteWebhook',
    controller: 'webhooks',
    method: 'deleteWebhook',
    call: (c) => c.deleteWebhook(WEBHOOK_ID, OPTIONS),
    expected: [STORE_ID, WEBHOOK_ID, OPTIONS],
  },
  {
    label: 'listWebhookEvents',
    controller: 'webhooks',
    method: 'listWebhookEvents',
    call: (c) => c.listWebhookEvents(WEBHOOK_ID, LIMIT, CURSOR, DIRECTION, OPTIONS),
    expected: [STORE_ID, WEBHOOK_ID, LIMIT, CURSOR, DIRECTION, OPTIONS],
  },
  {
    label: 'listStoreTransactionHistory',
    controller: 'transactionHistory',
    method: 'listStoreTransactionHistory',
    call: (c) => c.listStoreTransactionHistory(undefined, undefined, undefined, undefined, undefined, undefined, SEARCH, EMAIL, TOKEN_ID, METADATA, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, LIMIT, CURSOR, DIRECTION, OPTIONS),
    expected: [STORE_ID, undefined, undefined, undefined, undefined, undefined, undefined, SEARCH, EMAIL, TOKEN_ID, METADATA, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, LIMIT, CURSOR, DIRECTION, OPTIONS],
  },
  {
    label: 'createCustomerId',
    controller: 'stores',
    method: 'createCustomerId',
    call: (c) => c.createCustomerId({} as CreateCustomerIdRequest, OPTIONS),
    expected: [STORE_ID, {} as CreateCustomerIdRequest, OPTIONS],
  },
  {
    label: 'pollCharge',
    controller: 'charges',
    method: 'pollCharge',
    call: (c) => c.pollCharge(CHARGE_ID, MAX_ATTEMPTS, OPTIONS),
    expected: [STORE_ID, CHARGE_ID, MAX_ATTEMPTS, OPTIONS],
  },
];

/** Replaces the controller method a shortcut delegates to with a resolved spy. */
function spyFor(shortcut: Shortcut): jest.SpyInstance {
  return jest
    .spyOn(PROTOTYPES[shortcut.controller], shortcut.method as never)
    .mockResolvedValue(RESPONSE as never) as unknown as jest.SpyInstance;
}

const rows: Array<[string, Shortcut]> = SHORTCUTS.map((s) => [s.label, s]);

afterEach(() => {
  jest.restoreAllMocks();
});

describe('store-scoped shortcuts on the client', () => {
  it('covers every shortcut exactly once', () => {
    // A duplicated row would silently halve another shortcut's coverage.
    const labels = SHORTCUTS.map((s) => s.label);
    expect(new Set(labels).size).toBe(labels.length);
    expect(labels.length).toBe(50);
  });

  describe('with a store-level app token', () => {
    it.each(rows)(
      '%s delegates with the ids decoded from the token',
      async (_label, shortcut) => {
        const spy = spyFor(shortcut);

        await shortcut.call(clientWith(STORE_TOKEN));

        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy).toHaveBeenCalledWith(...shortcut.expected);
      }
    );

    it.each(rows)(
      '%s returns the controller response untouched',
      async (_label, shortcut) => {
        spyFor(shortcut);

        const response = await shortcut.call(clientWith(STORE_TOKEN));

        expect(response).toBe(RESPONSE);
      }
    );

    it.each(rows)(
      '%s delegates through the client’s own controller',
      async (_label, shortcut) => {
        const spy = spyFor(shortcut);
        const client = clientWith(STORE_TOKEN);

        await shortcut.call(client);

        // Not merely "some controller": the shortcut must not quietly build a
        // second one alongside the one the accessor hands callers.
        expect(spy.mock.contexts[0]).toBe(client[shortcut.controller]);
      }
    );
  });

  describe('when the token carries no usable store id', () => {
    // Tokens that carry a merchant but no usable store. These reach the *store*
    // guard in every shortcut, including the two-guard one, so they pin the
    // store-specific message.
    const merchantButNoStore: string[] = [
      MERCHANT_TOKEN,
      jwt({ merchant_id: MERCHANT_ID, store_id: 'store-1' }),
    ];

    // Tokens that yield no ids at all. `listSubscriptionCharges` checks the
    // merchant first, so for that one shortcut these surface the merchant
    // message rather than the store one — both are correct, and both must
    // still fail before a request is built.
    const nothingUsable: Array<() => Client> = [
      () => clientWith('not.a-jwt'),
      () => new Client({}),
    ];

    it.each(rows)('%s rejects a token with no usable store', async (
      _label,
      shortcut
    ) => {
      const spy = spyFor(shortcut);

      for (const token of merchantButNoStore) {
        await expect(shortcut.call(clientWith(token))).rejects.toThrow(
          /store-level App Token/
        );
      }

      // The guard runs before the controller is even reached, so a missing id
      // can never be interpolated into `/stores/null/...`.
      expect(spy).not.toHaveBeenCalled();
    });

    it.each(rows)('%s rejects a token with no usable ids at all', async (
      _label,
      shortcut
    ) => {
      const spy = spyFor(shortcut);

      for (const build of nothingUsable) {
        await expect(shortcut.call(build())).rejects.toThrow(/App Token/);
      }

      expect(spy).not.toHaveBeenCalled();
    });

    it.each(rows)('%s fails with a plain Error', async (_label, shortcut) => {
      spyFor(shortcut);

      const error = await shortcut
        .call(clientWith(MERCHANT_TOKEN))
        .catch((e) => e);

      // A precondition failure, never a transport one: nothing was sent, so it
      // must not arrive as the SDK's HTTP error type.
      expect(error).toBeInstanceOf(Error);
      expect(error).not.toBeInstanceOf(ApiError);
    });

    it.each(rows)('%s never puts the credential in the message', async (
      _label,
      shortcut
    ) => {
      spyFor(shortcut);

      const error: Error = await shortcut
        .call(clientWith(MERCHANT_TOKEN))
        .catch((e) => e);

      // The credential and its claims must never reach an error message or a
      // log — checked on every shortcut, not a sampled one, because each is a
      // separate call site that could have composed its own message.
      expect(error.message).not.toContain(MERCHANT_TOKEN);
      expect(error.message).not.toContain(MERCHANT_ID);
      expect(error.message).not.toContain(STORE_ID);
    });

    it.each(rows)('%s names itself and the explicit call', async (
      _label,
      shortcut
    ) => {
      spyFor(shortcut);

      const error: Error = await shortcut
        .call(clientWith(MERCHANT_TOKEN))
        .catch((e) => e);

      // The guard builds every message from the caller's own signature, so a
      // shortcut that forgot to identify itself would leave the user guessing
      // which of fifty calls failed.
      expect(error.message).toContain(shortcut.label);
      expect(error.message).toContain('with an explicit store id');
    });
  });

  describe('listSubscriptionCharges, scoped by merchant and store', () => {
    const shortcut = SHORTCUTS.find(
      (s) => s.label === 'listSubscriptionCharges'
    ) as Shortcut;

    it('rejects when the token carries no merchant', async () => {
      const spy = spyFor(shortcut);

      await expect(shortcut.call(clientWith(STORE_ONLY_TOKEN))).rejects.toThrow(
        /merchant/
      );

      expect(spy).not.toHaveBeenCalled();
    });

    it('does not leak the credential from the merchant guard either', async () => {
      spyFor(shortcut);

      const error: Error = await shortcut
        .call(clientWith(STORE_ONLY_TOKEN))
        .catch((e) => e);

      expect(error.message).not.toContain(STORE_ONLY_TOKEN);
      expect(error.message).not.toContain(MERCHANT_ID);
      expect(error.message).not.toContain(STORE_ID);
    });

    it('is the only shortcut that resolves a merchant id', () => {
      // If another shortcut ever starts expecting a merchant id, it needs the
      // merchant-guard cases above too — this row keeps that honest.
      const withMerchant = SHORTCUTS.filter(
        (s) => s.expected[0] === MERCHANT_ID
      );

      expect(withMerchant.map((s) => s.label)).toEqual([
        'listSubscriptionCharges',
      ]);
    });
  });
});
