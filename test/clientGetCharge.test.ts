/**
 * Custom test (not auto-generated): pins `client.getCharge(chargeId)` — the
 * store-scoped convenience call that reads the store id from the configured App
 * Token instead of making the caller pass (and persist) one.
 *
 * Two things are being guarded here.
 *
 * First, the *guard*: when the configured token carries no usable `store_id`,
 * the call must fail before a request is built. Interpolating a missing id
 * would send `GET /stores/null/charges/{id}` — a confusing 4xx instead of a
 * clear client-side error — so the failure cases assert not just the throw but
 * that the controller was never reached.
 *
 * Second, the *delegation*: on the happy path this must behave exactly like
 * `charges.getCharge(storeId, chargeId, …)`, forwarding every argument and
 * returning the response untouched. Anything else and the shortcut would be a
 * second, subtly different way to fetch a charge.
 *
 * Everything is synthetic and offline — no network, no environment, no real
 * credential. Note that the SDK test harness injects
 * `UNIVAPAY_CLIENT_SDK_JWT_TOKEN=test-jwt`, which is not a JWT at all, so a test
 * resting on the shared `testClient` would silently exercise only the failure
 * path. Hence the locally built clients below.
 *
 * Six more SDKs are expected to mirror this contract; keep the case table
 * intact when porting.
 */

import {
  ApiError,
  CancelsApi,
  ChargesApi,
  Charge,
  CheckoutApi,
  Client,
  DirectDebitApi,
  MerchantsApi,
  RefundsApi,
  StoresApi,
  SubscriptionsApi,
  TransactionHistoryApi,
  TransactionTokensApi,
  WebhooksApi,
} from '../src';
import type { ApiResponse, RequestOptions } from '../src/core';

const MERCHANT_ID = '11ec8e24-0ecf-2c5a-923c-331b915dc311';
const STORE_ID = '11ec8e24-b133-6c68-b54d-971717202e9b';
const CHARGE_ID = '11ec8e24-c5f5-6f2e-b9b0-1f4d3c6a9e10';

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

const clientWith = (jwtToken: string) =>
  new Client({
    bearerAuthCredentials: { secretKey: 'not-a-real-secret', jwtToken },
  });

/** Stands in for a real API response; identity is what the delegation test checks. */
const RESPONSE = {
  statusCode: 200,
  headers: {},
  result: { id: CHARGE_ID } as Charge,
  body: '',
} as ApiResponse<Charge>;

describe('client.getCharge(chargeId)', () => {
  let getCharge: jest.SpyInstance;

  beforeEach(() => {
    getCharge = jest
      .spyOn(ChargesApi.prototype, 'getCharge')
      .mockResolvedValue(RESPONSE);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('with a store-level app token', () => {
    it('delegates with the store id decoded from the token', async () => {
      await clientWith(STORE_TOKEN).getCharge(CHARGE_ID);

      expect(getCharge).toHaveBeenCalledTimes(1);
      expect(getCharge).toHaveBeenCalledWith(
        STORE_ID,
        CHARGE_ID,
        undefined,
        undefined
      );
    });

    it('forwards the polling flag', async () => {
      await clientWith(STORE_TOKEN).getCharge(CHARGE_ID, true);

      expect(getCharge).toHaveBeenCalledWith(
        STORE_ID,
        CHARGE_ID,
        true,
        undefined
      );
    });

    it('forwards request options', async () => {
      // `RequestOptions` carries only `abortSignal`; the point here is that
      // whatever the caller passes reaches the controller unchanged.
      const requestOptions: RequestOptions = {
        abortSignal: new AbortController().signal,
      };

      await clientWith(STORE_TOKEN).getCharge(CHARGE_ID, false, requestOptions);

      expect(getCharge).toHaveBeenCalledWith(
        STORE_ID,
        CHARGE_ID,
        false,
        requestOptions
      );
    });

    it('returns the controller response untouched', async () => {
      const response = await clientWith(STORE_TOKEN).getCharge(CHARGE_ID);

      expect(response).toBe(RESPONSE);
    });

    it('reuses one controller across calls', async () => {
      const client = clientWith(STORE_TOKEN);

      await client.getCharge(CHARGE_ID);
      await client.getCharge(CHARGE_ID);

      // `mock.contexts` is the documented array of `this` per call;
      // `mock.instances` only happens to hold the same values because
      // jest-mock records `this` there too, `new` or not.
      expect(getCharge.mock.contexts[0]).toBe(getCharge.mock.contexts[1]);
    });

    it('delegates through the client’s own charges controller', async () => {
      const client = clientWith(STORE_TOKEN);

      await client.getCharge(CHARGE_ID);

      // Not merely "some ChargesApi": the shortcut must not quietly build a
      // second controller alongside the one `client.charges` hands callers.
      expect(getCharge.mock.contexts[0]).toBe(client.charges);
    });

    it('does not share that controller with a reconfigured clone', async () => {
      const client = clientWith(STORE_TOKEN);
      await client.getCharge(CHARGE_ID);

      // The clone carries different credentials, so reusing the original's
      // controller would send its requests with the wrong store's builder.
      const clone = client.withConfiguration({
        bearerAuthCredentials: {
          secretKey: 'not-a-real-secret',
          jwtToken: MERCHANT_TOKEN,
        },
      });
      await expect(clone.getCharge(CHARGE_ID)).rejects.toThrow();

      expect(getCharge).toHaveBeenCalledTimes(1);
    });
  });

  describe('when the token carries no usable store id', () => {
    const cases: Array<[string, Client]> = [
      ['a merchant-level token', clientWith(MERCHANT_TOKEN)],
      ['no configured credentials', new Client({})],
      ['a malformed token', clientWith('not.a-jwt')],
      [
        'a store_id that is not a UUID',
        clientWith(jwt({ merchant_id: MERCHANT_ID, store_id: 'store-1' })),
      ],
    ];

    it.each(cases)('rejects with %s', async (_label, client) => {
      await expect(client.getCharge(CHARGE_ID)).rejects.toThrow(
        /store-level App Token/
      );
    });

    it.each(cases)('issues no request with %s', async (_label, client) => {
      await expect(client.getCharge(CHARGE_ID)).rejects.toThrow();

      expect(getCharge).not.toHaveBeenCalled();
    });

    it.each(cases)('fails with a plain Error given %s', async (
      _label,
      client
    ) => {
      const error = await client.getCharge(CHARGE_ID).catch((e) => e);

      // A precondition failure, never a transport one: nothing was sent, so it
      // must not arrive as the SDK's HTTP error type.
      expect(error).toBeInstanceOf(Error);
      expect(error).not.toBeInstanceOf(ApiError);
    });

    it('never puts the credential in the message', async () => {
      const error: Error = await clientWith(MERCHANT_TOKEN)
        .getCharge(CHARGE_ID)
        .catch((e) => e);

      expect(error.message).not.toContain(MERCHANT_TOKEN);
      expect(error.message).not.toContain(MERCHANT_ID);
      expect(error.message).not.toContain(STORE_ID);
    });
  });
});

/**
 * The client's controller accessors, which this SDK lacked while the other six
 * all had them (`client.charges` in Python and Ruby, `getChargesApi()` in Java
 * and PHP, `ChargesApi` in C# and Go). Callers previously had to write
 * `new ChargesApi(client)` by hand.
 */
describe('client controller accessors', () => {
  const client = new Client({
    bearerAuthCredentials: {
      secretKey: 'not-a-real-secret',
      jwtToken: STORE_TOKEN,
    },
  });

  const accessors: Array<[string, () => unknown, Function]> = [
    ['cancels', () => client.cancels, CancelsApi],
    ['charges', () => client.charges, ChargesApi],
    ['checkout', () => client.checkout, CheckoutApi],
    ['directDebit', () => client.directDebit, DirectDebitApi],
    ['merchants', () => client.merchants, MerchantsApi],
    ['refunds', () => client.refunds, RefundsApi],
    ['stores', () => client.stores, StoresApi],
    ['subscriptions', () => client.subscriptions, SubscriptionsApi],
    [
      'transactionHistory',
      () => client.transactionHistory,
      TransactionHistoryApi,
    ],
    ['transactionTokens', () => client.transactionTokens, TransactionTokensApi],
    ['webhooks', () => client.webhooks, WebhooksApi],
  ];

  it.each(accessors)('exposes %s', (_name, read, type) => {
    expect(read()).toBeInstanceOf(type);
  });

  it.each(accessors)('reuses one %s controller', (_name, read) => {
    // Built on first use and then held, so a caller in a request loop does not
    // allocate a controller per call.
    expect(read()).toBe(read());
  });

  it('gives a reconfigured clone its own controllers', () => {
    const clone = client.withConfiguration({});

    // withConfiguration() builds a fresh Client, so a cached controller — which
    // captured the original's request builder factory, and with it its
    // credentials — must never leak into the clone.
    expect(clone.charges).not.toBe(client.charges);
  });
});
