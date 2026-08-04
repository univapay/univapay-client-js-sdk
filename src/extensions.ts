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

ChargesApi.prototype.pollCharge = async function (
  this: ChargesApi,
  storeId: string,
  id: string,
  maxAttempts: number = 10,
  requestOptions?: RequestOptions
): Promise<ApiResponse<Charge>> {
  const terminalStatuses = [
    ChargeStatus.Successful,
    ChargeStatus.Failed,
    ChargeStatus.Error,
    ChargeStatus.Canceled,
    ChargeStatus.Authorized,
    ChargeStatus.Awaiting,
  ];
  let attempts = 0;
  while (attempts < maxAttempts) {
    const response = await this.getCharge(storeId, id, true, requestOptions);
    if (
      response.result &&
      response.result.status &&
      terminalStatuses.includes(response.result.status)
    ) {
      return response;
    }
    attempts++;
  }
  return this.getCharge(storeId, id, true, requestOptions);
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
