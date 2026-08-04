/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  ChargeMode,
  CursorDirectionQuery,
  Refund,
  RefundCreateRequest,
  RefundList,
  RefundReasonRequest,
  RefundReasonResponse,
  RefundsApi,
  RefundStatus,
  RefundUpdateRequest,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('RefundsApi', () => {
  let controller : RefundsApi;

  beforeAll(() => {
    controller = new RefundsApi(testClient);
  });

  it('should Test listRefunds', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const metadata = 'order_id: 12345';

    const response = await makeApiCall(
      () => controller.listRefunds(
        storeId,
        chargeId,
        limit,
        cursor,
        cursorDirection,
        metadata
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: RefundList = {
      items: [
        {
          id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
          status: RefundStatus.Successful,
          amount: 1000,
          currency: 'JPY',
          amountFormatted: 1000,
          reason: RefundReasonResponse.CustomerRequest,
          message: 'Customer returned item',
          error: {
          },
          metadata: {
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-09T07:35:50.000000Z',
          updatedOn: '2026-04-09T07:36:00.000000Z',
        },
        {
          id: 'c5e0afb0-dac4-5f87-b36e-c72f8f5932c7',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          chargeId: '7fac5f6d-7a1b-51e4-b5f2-1f2ad6f95fa9',
          status: RefundStatus.Pending,
          amount: 2500,
          currency: 'JPY',
          amountFormatted: 2500,
          reason: RefundReasonResponse.Duplicate,
          message: 'Duplicate charge',
          error: {
          },
          metadata: {
            orderId: 'ORD-1002',
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-10T10:00:00.000000Z',
          updatedOn: '2026-04-10T10:00:05.000000Z',
        },
        {
          id: 'd6f1bac1-ebd5-6098-c47f-d83a906043d8',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          chargeId: '80bd6a7e-8b2c-62f5-c6a3-2a3be7a06aba',
          status: RefundStatus.Successful,
          amount: 500,
          currency: 'JPY',
          amountFormatted: 500,
          reason: RefundReasonResponse.Fraud,
          message: 'Fraudulent transaction reversed',
          error: {
          },
          metadata: {
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-11T14:22:08.000000Z',
          updatedOn: '2026-04-11T14:22:20.000000Z',
        }
      ],
      hasMore: false,
      totalHits: 3,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createRefund', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const body: RefundCreateRequest = {
      amount: 1000,
      currency: 'JPY',
      reason: RefundReasonRequest.CustomerRequest,
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.createRefund(storeId, chargeId, body, idempotencyKey)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Refund = {
      id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      status: RefundStatus.Pending,
      amount: 1000,
      currency: 'JPY',
      amountFormatted: 1000,
      reason: RefundReasonResponse.CustomerRequest,
      message: 'Customer returned item',
      error: null,
      metadata: {
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-09T07:35:50.000000Z',
      updatedOn: '2026-04-09T07:35:50.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getRefund', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const polling = true;

    const response = await makeApiCall(
      () => controller.getRefund(storeId, chargeId, id, polling)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Refund = {
      id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      status: RefundStatus.Successful,
      amount: 1000,
      currency: 'JPY',
      amountFormatted: 1000,
      reason: RefundReasonResponse.CustomerRequest,
      message: 'Customer returned item',
      error: null,
      metadata: {
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-09T07:35:50.000000Z',
      updatedOn: '2026-04-09T07:36:00.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateRefund', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const body: RefundUpdateRequest = {
      metadata: {
        orderId: '12345',
      },
      message: 'Updated reason note',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateRefund(
        storeId,
        chargeId,
        id,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Refund = {
      id: 'b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      status: RefundStatus.Successful,
      amount: 1000,
      currency: 'JPY',
      amountFormatted: 1000,
      reason: RefundReasonResponse.CustomerRequest,
      message: 'Updated reason note',
      error: null,
      metadata: {
        orderId: '12345',
      },
      mode: ChargeMode.Live,
      createdOn: '2026-04-09T07:35:50.000000Z',
      updatedOn: '2026-04-09T08:00:00.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
