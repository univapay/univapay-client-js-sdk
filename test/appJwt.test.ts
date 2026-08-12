/**
 * Custom test (not auto-generated): pins the App Token claim-decoding contract
 * behind `getCurrentMerchantId()` / `getCurrentStoreId()`.
 *
 * This contract is implemented seven times — once per SDK — and has already
 * drifted twice: the Python SDK accepted non-canonical UUIDs that the others
 * rejected, and this SDK rejected a payload segment carrying `=` padding that
 * the others accepted. Neither was caught by a test, because none existed.
 *
 * So the cases below are deliberately a *shared table*: keep them identical in
 * all seven SDKs. The failure being guarded against is the languages disagreeing
 * with each other, which no single-language suite can see.
 *
 * Everything here is synthetic and offline — no network, no environment, no real
 * credential. That matters twice over: this file must pass in CI where no token
 * is configured, and it ships inside the published npm package.
 */

import { Client } from '../src';

const MERCHANT_ID = '11ec8e24-0ecf-2c5a-923c-331b915dc311';
const STORE_ID = '11ec8e24-b133-6c68-b54d-971717202e9b';

/** Builds a JWT carrying `claims`. Header and signature are inert — nothing verifies them. */
function jwt(claims: unknown, { padded = false } = {}): string {
  const header = Buffer.from('{"alg":"HS256","typ":"JWT"}').toString('base64url');
  let payload = Buffer.from(JSON.stringify(claims)).toString('base64url');
  if (padded) {
    // base64url is normally unpadded, but some producers keep the '=' padding.
    payload = payload.padEnd(payload.length + ((4 - (payload.length % 4)) % 4), '=');
  }
  return `${header}.${payload}.c2ln`;
}

const clientWith = (jwtToken: string) =>
  new Client({
    bearerAuthCredentials: { secretKey: 'not-a-real-secret', jwtToken },
  });

describe('App token claim decoding', () => {
  it('reads both ids from a store-level token', () => {
    const client = clientWith(jwt({ merchant_id: MERCHANT_ID, store_id: STORE_ID }));

    expect(client.getCurrentMerchantId()).toBe(MERCHANT_ID);
    expect(client.getCurrentStoreId()).toBe(STORE_ID);
  });

  it('reads the merchant from a merchant-level token, and reports no store', () => {
    // A merchant-level token carries no store_id claim at all. Null here is the
    // correct answer, not a decoding failure.
    const client = clientWith(jwt({ merchant_id: MERCHANT_ID }));

    expect(client.getCurrentMerchantId()).toBe(MERCHANT_ID);
    expect(client.getCurrentStoreId()).toBeNull();
  });

  it('accepts a payload segment that carries = padding', () => {
    // Regression: the base64url guard once excluded '=', making this SDK the only
    // one of the seven that returned null for a padded — but still valid — token.
    const client = clientWith(jwt({ merchant_id: MERCHANT_ID, store_id: STORE_ID }, { padded: true }));

    expect(client.getCurrentMerchantId()).toBe(MERCHANT_ID);
    expect(client.getCurrentStoreId()).toBe(STORE_ID);
  });

  describe('returns null — never throws — for', () => {
    const notBase64Url = 'aGRy.!!!!.c2ln';
    const jsonArrayPayload = `aGRy.${Buffer.from('[1,2]').toString('base64url')}.c2ln`;
    const notJsonPayload = `aGRy.${Buffer.from('definitely not json').toString('base64url')}.c2ln`;

    const cases: Array<[string, string]> = [
      ['a claim that is JSON null', jwt({ store_id: null })],
      ['a claim that is not a string', jwt({ store_id: 42 })],
      ['an undashed 32-character UUID', jwt({ store_id: STORE_ID.replace(/-/g, '') })],
      ['a braced UUID', jwt({ store_id: `{${STORE_ID}}` })],
      ['a urn:uuid: prefixed UUID', jwt({ store_id: `urn:uuid:${STORE_ID}` })],
      ['short hex groups (1-1-1-1-1)', jwt({ store_id: '1-1-1-1-1' })],
      ['a UUID with a trailing newline', jwt({ store_id: `${STORE_ID}\n` })],
      ['a UUID padded with spaces', jwt({ store_id: ` ${STORE_ID} ` })],
      ['a two-segment token', 'aGRy.c2ln'],
      ['a payload that is not base64url', notBase64Url],
      ['a payload that is a JSON array', jsonArrayPayload],
      ['a payload that is not JSON', notJsonPayload],
      ['an empty string', ''],
      // The Authorization header value is `{secret}.{jwt}` — four segments once
      // split. Pasting that whole value into the jwtToken field is the mistake
      // the guide warns about, and it must degrade to null, not to a wrong id.
      ['the combined {secret}.{jwt} header value', `c2VjcmV0.${jwt({ store_id: STORE_ID })}`],
    ];

    it.each(cases)('%s', (_label, token) => {
      const client = clientWith(token);

      expect(() => client.getCurrentStoreId()).not.toThrow();
      expect(client.getCurrentStoreId()).toBeNull();
    });
  });

  it('returns null when no credentials are configured', () => {
    const client = new Client({});

    expect(client.getCurrentMerchantId()).toBeNull();
    expect(client.getCurrentStoreId()).toBeNull();
  });
});
