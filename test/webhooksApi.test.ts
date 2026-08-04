/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CursorDirectionQuery,
  Webhook,
  WebhookCreateRequest,
  WebhookEventList,
  WebhookList,
  WebhooksApi,
  WebhookTrigger,
  WebhookUpdateRequest,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('WebhooksApi', () => {
  let controller : WebhooksApi;

  beforeAll(() => {
    controller = new WebhooksApi(testClient);
  });

  it('should Test listWebhooks', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const active = true;

    const response = await makeApiCall(
      () => controller.listWebhooks(
        storeId,
        limit,
        cursor,
        cursorDirection,
        active
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookList = {
      items: [
        {
          id: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          triggers: [
            WebhookTrigger.ChargeFinished,
            WebhookTrigger.RefundFinished
          ],
          url: 'https://example.com/webhooks/payments',
          authToken: 'my-secret-token',
          active: true,
          isIntegration: false,
          createdOn: '2026-04-01T00:00:00.000000Z',
          updatedOn: '2026-04-02T00:00:00.000000Z',
        },
        {
          id: 'e4f5a6b7-c8d9-0123-ef01-23456789abcd',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          triggers: [
            WebhookTrigger.SubscriptionPayment,
            WebhookTrigger.SubscriptionFailure
          ],
          url: 'https://example.com/webhooks/subscriptions',
          authToken: null,
          active: true,
          isIntegration: false,
          createdOn: '2026-04-03T08:30:00.000000Z',
          updatedOn: '2026-04-03T08:30:00.000000Z',
        },
        {
          id: 'f5a6b7c8-d9e0-1234-f012-3456789abcde',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          triggers: [
            WebhookTrigger.CancelFinished
          ],
          url: 'https://example.com/webhooks/cancels',
          authToken: 'legacy-token',
          active: false,
          isIntegration: false,
          createdOn: '2026-03-20T12:00:00.000000Z',
          updatedOn: '2026-04-05T09:15:00.000000Z',
        }
      ],
      hasMore: false,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createWebhook', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const body: WebhookCreateRequest = {
      triggers: [
        WebhookTrigger.ChargeFinished
      ],
      url: 'https://example.com/webhooks/payments',
      authToken: 'my-secret-token',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.createWebhook(storeId, body, idempotencyKey)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Webhook = {
      id: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      triggers: [
        WebhookTrigger.ChargeFinished,
        WebhookTrigger.RefundFinished
      ],
      url: 'https://example.com/webhooks/payments',
      authToken: 'my-secret-token',
      active: true,
      isIntegration: false,
      createdOn: '2026-04-01T00:00:00.000000Z',
      updatedOn: '2026-04-01T00:00:00.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getWebhook', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.getWebhook(storeId, id)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Webhook = {
      id: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      triggers: [
        WebhookTrigger.ChargeFinished
      ],
      url: 'https://example.com/webhooks/payments',
      active: true,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateWebhook', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const body: WebhookUpdateRequest = {
      active: false,
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateWebhook(storeId, id, body, idempotencyKey)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Webhook = {
      id: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      triggers: [
        WebhookTrigger.ChargeFinished
      ],
      url: 'https://example.com/webhooks/v2',
      active: false,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test deleteWebhook', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.deleteWebhook(storeId, id)
    );

    expect(response.statusCode).toBe(204);
  });

  it('should Test listWebhookEvents', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listWebhookEvents(
        storeId,
        id,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookEventList = {
      items: [
        {
          id: 'e1f2a3b4-c5d6-7890-efab-123456789cde',
          webhookId: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
          event: WebhookTrigger.ChargeFinished,
          successful: true,
          firedOn: '2026-04-09T07:36:00.000000Z',
          errorMessage: null,
          createdOn: '2026-04-09T07:35:50.000000Z',
        },
        {
          id: 'f2a3b4c5-d6e7-8901-fabc-23456789cdef',
          webhookId: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
          event: WebhookTrigger.RefundFinished,
          successful: true,
          firedOn: '2026-04-10T11:00:05.000000Z',
          errorMessage: null,
          createdOn: '2026-04-10T11:00:00.000000Z',
        },
        {
          id: 'a3b4c5d6-e7f8-9012-abcd-3456789cdef0',
          webhookId: 'd3e4f5a6-b7c8-9012-def0-123456789abc',
          event: WebhookTrigger.CancelFinished,
          successful: false,
          firedOn: '2026-04-11T15:30:10.000000Z',
          errorMessage: 'Connection timed out after 10s',
          createdOn: '2026-04-11T15:30:00.000000Z',
        }
      ],
      hasMore: false,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test redeliverWebhookEvent', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const eventId = 'e1f2a3b4-c5d6-7890-efab-123456789cde';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.redeliverWebhookEvent(
        storeId,
        id,
        eventId,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(202);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected = {  };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
