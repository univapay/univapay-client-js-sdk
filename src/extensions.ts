/**
 * Hand-authored SDK extensions kept OUTSIDE the generated files.
 *
 * APIMatic regenerates the controllers and the client on every build, so any
 * customization injected into those files risks a merge conflict whenever the
 * spec changes nearby. Keeping the extensions here — in a file APIMatic never
 * generates — means regeneration can never conflict with them.
 *
 * Importing this module (the client does) augments the generated API classes
 * with the `poll*` helpers and exposes the idempotency request interceptor.
 */
import { SdkRequestBuilder } from './clientInterface.js';
import { ApiResponse, RequestOptions, setHeader } from './core.js';
import { CancelsApi } from './controllers/cancelsApi.js';
import { ChargesApi } from './controllers/chargesApi.js';
import { RefundsApi } from './controllers/refundsApi.js';
import { SubscriptionsApi } from './controllers/subscriptionsApi.js';
import { Cancel } from './models/cancel.js';
import { CancelStatus } from './models/cancelStatus.js';
import { Charge } from './models/charge.js';
import { ChargeStatus } from './models/chargeStatus.js';
import { Refund } from './models/refund.js';
import { RefundStatus } from './models/refundStatus.js';
import { Subscription } from './models/subscription.js';
import { SubscriptionStatus } from './models/subscriptionStatus.js';

// ── Idempotency interceptor (used by the generated client) ──────────────────
const randomUUID =
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? () => crypto.randomUUID()
    : () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          const v = c === 'x' ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        });
      };

export function withIdempotencyHeader(rb: SdkRequestBuilder) {
  rb.interceptRequest((request) => {
    const method = request.method?.toUpperCase();
    if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
      const headers = request.headers ?? {};
      const hasIdempotency = Object.keys(headers).some(
        (h) => h.toLowerCase() === 'idempotency-key'
      );
      if (!hasIdempotency) {
        setHeader(headers, 'idempotency-key', randomUUID());
      }
      return { ...request, headers };
    }
    return request;
  });
}

// ── poll* helpers, attached to the generated controller prototypes ──────────
declare module './controllers/chargesApi.js' {
  interface ChargesApi {
    pollCharge(
      storeId: string,
      id: string,
      maxAttempts?: number,
      requestOptions?: RequestOptions
    ): Promise<ApiResponse<Charge>>;
  }
}

declare module './controllers/cancelsApi.js' {
  interface CancelsApi {
    pollCancel(
      storeId: string,
      chargeId: string,
      id: string,
      maxAttempts?: number,
      requestOptions?: RequestOptions
    ): Promise<ApiResponse<Cancel>>;
  }
}

declare module './controllers/refundsApi.js' {
  interface RefundsApi {
    pollRefund(
      storeId: string,
      chargeId: string,
      id: string,
      maxAttempts?: number,
      requestOptions?: RequestOptions
    ): Promise<ApiResponse<Refund>>;
  }
}

declare module './controllers/subscriptionsApi.js' {
  interface SubscriptionsApi {
    pollSubscription(
      storeId: string,
      id: string,
      maxAttempts?: number,
      requestOptions?: RequestOptions
    ): Promise<ApiResponse<Subscription>>;
  }
}

// Valid transitions out of each non-final charge status; polling stops only
// when the charge reaches a status reachable from where it started — e.g.
// polling an `awaiting` charge (3DS) waits for `authorized`, it does not stop
// on `awaiting`.
const chargeTransitions: Partial<Record<ChargeStatus, readonly ChargeStatus[]>> = {
  [ChargeStatus.Pending]: [
    ChargeStatus.Awaiting,
    ChargeStatus.Authorized,
    ChargeStatus.Successful,
    ChargeStatus.Failed,
    ChargeStatus.Error,
    ChargeStatus.Canceled,
  ],
  [ChargeStatus.Awaiting]: [
    ChargeStatus.Authorized,
    ChargeStatus.Successful,
    ChargeStatus.Failed,
    ChargeStatus.Error,
    ChargeStatus.Canceled,
  ],
  [ChargeStatus.Authorized]: [
    ChargeStatus.Successful,
    ChargeStatus.Failed,
    ChargeStatus.Error,
    ChargeStatus.Canceled,
  ],
};

ChargesApi.prototype.pollCharge = async function (
  this: ChargesApi,
  storeId: string,
  id: string,
  maxAttempts: number = 10,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Charge>> {
  // Instant read (no hold) to key the transition map off the charge's current
  // status; a held first read could observe a transition and re-key the map
  // one state too far.
  let response = await this.getCharge(storeId, id, undefined, requestOptions);
  const status = response.result?.status;
  const targets = chargeTransitions[status ?? ChargeStatus.Pending];
  if (!targets) {
    // Already in a final status polling cannot leave.
    return response;
  }
  let attempts = 0;
  while (attempts < maxAttempts) {
    response = await this.getCharge(storeId, id, true, requestOptions);
    if (
      response.result &&
      response.result.status &&
      targets.includes(response.result.status)
    ) {
      return response;
    }
    attempts++;
  }
  // Attempts exhausted: a poll timeout, not a failure — fall back to the
  // webhook rather than treating the charge as failed.
  return response;
};

CancelsApi.prototype.pollCancel = async function (
  this: CancelsApi,
  storeId: string,
  chargeId: string,
  id: string,
  maxAttempts: number = 10,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Cancel>> {
  const terminalStatuses = [
    CancelStatus.Successful,
    CancelStatus.Failed,
    CancelStatus.Error,
  ];
  let attempts = 0;
  while (attempts < maxAttempts) {
    const response = await this.getCancel(storeId, chargeId, id, true, requestOptions);
    if (
      response.result &&
      response.result.status &&
      terminalStatuses.includes(response.result.status)
    ) {
      return response;
    }
    attempts++;
  }
  return this.getCancel(storeId, chargeId, id, true, requestOptions);
};

RefundsApi.prototype.pollRefund = async function (
  this: RefundsApi,
  storeId: string,
  chargeId: string,
  id: string,
  maxAttempts: number = 10,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Refund>> {
  const terminalStatuses = [
    RefundStatus.Successful,
    RefundStatus.Failed,
    RefundStatus.Error,
  ];
  let attempts = 0;
  while (attempts < maxAttempts) {
    const response = await this.getRefund(storeId, chargeId, id, true, requestOptions);
    if (
      response.result &&
      response.result.status &&
      terminalStatuses.includes(response.result.status)
    ) {
      return response;
    }
    attempts++;
  }
  return this.getRefund(storeId, chargeId, id, true, requestOptions);
};

SubscriptionsApi.prototype.pollSubscription = async function (
  this: SubscriptionsApi,
  storeId: string,
  id: string,
  maxAttempts: number = 10,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Subscription>> {
  let attempts = 0;
  while (attempts < maxAttempts) {
    const response = await this.getSubscription(storeId, id, true, requestOptions);
    if (
      response.result &&
      response.result.status &&
      response.result.status !== SubscriptionStatus.Unverified
    ) {
      return response;
    }
    attempts++;
  }
  return this.getSubscription(storeId, id, true, requestOptions);
};

// ── App token (JWT) claim decoding ──────────────────────────────────────────
//
// A UnivaPay app token JWT carries the context it was issued for. A
// store-level token has both `merchant_id` and `store_id`; a merchant-level
// token has only `merchant_id`. The generated client exposes these as
// `getCurrentMerchantId()` / `getCurrentStoreId()`.
//
// Decoding only reads the payload segment — it does NOT verify the signature,
// which is deliberate. The value is the caller's own credential, already
// trusted by virtue of being configured on the client; nothing here is an
// authorization decision. Never use these values to authenticate a third
// party's token.

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Decodes a base64url segment to a UTF-8 string, or null if it is not valid base64url. */
function decodeBase64Url(segment: string): string | null {
  if (!/^[A-Za-z0-9_-]+={0,2}$/.test(segment)) {
    return null;
  }
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    '='
  );
  try {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(padded, 'base64').toString('utf8');
    }
    // Browser fallback: atob yields a byte string, so re-decode it as UTF-8.
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return null;
  }
}

/**
 * Decodes the payload of a JWT without verifying its signature.
 *
 * Returns null unless the token is a well-formed three-segment JWT whose
 * payload segment is base64url-encoded JSON describing an object.
 */
export function decodeJwtPayload(
  jwtToken?: string | null
): Record<string, unknown> | null {
  if (!jwtToken) {
    return null;
  }
  const segments = jwtToken.split('.');
  if (segments.length !== 3) {
    return null;
  }
  const json = decodeBase64Url(segments[1]);
  if (json === null) {
    return null;
  }
  try {
    const payload = JSON.parse(json);
    if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
      return null;
    }
    return payload as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * Reads a claim from a JWT payload and returns it only if it is a UUID.
 *
 * Anything else — claim absent, null, a non-string, or a string that is not a
 * UUID — yields null, so a caller never has to distinguish "not set" from
 * "could not decode".
 */
export function readUuidClaim(
  jwtToken: string | null | undefined,
  claim: string
): string | null {
  const payload = decodeJwtPayload(jwtToken);
  if (payload === null) {
    return null;
  }
  const value = payload[claim];
  return typeof value === 'string' && UUID_PATTERN.test(value) ? value : null;
}

// ── Store-scoped convenience calls ──────────────────────────────────────────
//
// Store-scoped endpoints take a store id that callers would otherwise have to
// persist — but the app token already carries it. `Client.getCharge(chargeId)`
// resolves the id from the configured token and guards it here before touching
// a controller; the call itself stays on the client.
//
// The guard takes an already-resolved id instead of reading it off a Client:
// `client.ts` imports this file, so importing `Client` back would close a module
// cycle — one that fails at load time rather than at compile time, surfacing as
// an unrelated crash.

/**
 * Asserts that a store id was resolvable from the configured app token.
 *
 * Named and shaped to match `AppJwt.requireStoreId` in the Java and PHP SDKs
 * and `RequireStoreId` in the C# one, so the guard reads the same in every
 * language. Returning the id (rather than fetching on the caller's behalf)
 * keeps the check ahead of every side effect: the caller only touches a
 * controller once this has returned.
 *
 * This is the *only* place a missing-store message is built. Shortcuts pass
 * their own signature in rather than composing an error themselves, so the
 * wording — and the rule that the credential and its claims never appear in it
 * — is enforced in one place for all of them.
 *
 * @param storeId   The store id resolved from the app token, or null/undefined
 *                  when the token carries none.
 * @param shortcut  The calling shortcut's signature, e.g. `getCharge(chargeId)`.
 * @param explicit  The explicit-store call to fall back to, including the
 *                  controller it lives on, e.g.
 *                  `getCharge(storeId, chargeId) on ChargesApi`.
 * @return `storeId`, when it is present.
 * @throws Error when it is not — so a missing id can never reach the request
 *         path as `/stores/null/charges/{id}`.
 */
export function requireStoreId(
  storeId: string | null | undefined,
  shortcut: string,
  explicit: string
): string {
  // Falsy rather than `=== null`: `getCurrentStoreId()` returns `string | null`
  // today, but this guard is the last thing between a missing id and
  // `/stores/undefined/charges/{id}`, so it must not depend on which absent
  // value reaches it.
  if (!storeId) {
    // Says nothing about the token itself: the credential and its claims must
    // never reach an error message or a log. A merchant-level token reaching
    // here is not a broken token — it is simply not scoped to a store.
    throw new Error(
      `${shortcut} requires a store-level App Token: the configured token ` +
        `carries no usable "store_id" claim. Use a store-level App Token, or ` +
        `call ${explicit} with an explicit store id.`
    );
  }
  return storeId;
}

/**
 * Asserts that a merchant id was resolvable from the configured app token.
 *
 * The store guard's sibling, for the one shortcut whose endpoint is scoped by
 * both ids (`listSubscriptionCharges`). Every app token — merchant-level or
 * store-level — carries a `merchant_id`, so unlike the store guard this is not
 * a case callers are expected to hit: it fires only for a token that could not
 * be decoded at all, and exists so that failure surfaces locally instead of as
 * a request to `/merchants/null/…`.
 *
 * @param merchantId  The merchant id resolved from the app token, or
 *                    null/undefined when the token carries none.
 * @param shortcut    The calling shortcut's signature.
 * @param explicit    The explicit-ids call to fall back to, including the
 *                    controller it lives on.
 * @return `merchantId`, when it is present.
 * @throws Error when it is not.
 */
export function requireMerchantId(
  merchantId: string | null | undefined,
  shortcut: string,
  explicit: string
): string {
  if (!merchantId) {
    // Same rule as the store guard: nothing about the token or its claims.
    throw new Error(
      `${shortcut} requires an App Token carrying a merchant: the configured ` +
        `token carries no usable "merchant_id" claim. Use a valid App Token, ` +
        `or call ${explicit} with an explicit merchant id.`
    );
  }
  return merchantId;
}
