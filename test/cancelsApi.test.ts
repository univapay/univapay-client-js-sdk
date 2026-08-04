/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Cancel,
  CancelCreateRequest,
  CancelList,
  CancelsApi,
  CancelStatus,
  CancelUpdateRequest,
  ChargeMode,
  CursorDirectionQuery,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('CancelsApi', () => {
  let controller : CancelsApi;

  beforeAll(() => {
    controller = new CancelsApi(testClient);
  });

  it('should Test listCancels', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listCancels(
        storeId,
        chargeId,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CancelList = {
      items: [
        {
          id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
          chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          status: CancelStatus.Successful,
          error: {
          },
          metadata: {
            orderId: 'ORD-987',
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-09T07:35:50.000000Z',
          updatedOn: '2026-04-09T07:36:00.000000Z',
        },
        {
          id: 'b2c3d4e5-f6a7-8901-bcde-f23456789012',
          chargeId: '7fac5f6d-7a1b-51e4-b5f2-1f2ad6f95fa9',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          status: CancelStatus.Successful,
          error: {
          },
          metadata: {
            orderId: 'ORD-988',
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-10T10:00:00.000000Z',
          updatedOn: '2026-04-10T10:00:12.000000Z',
        },
        {
          id: 'c3d4e5f6-a7b8-9012-cdef-345678901234',
          chargeId: '80bd6a7e-8b2c-62f5-c6a3-2a3be7a06aba',
          storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
          status: CancelStatus.Pending,
          error: {
          },
          metadata: {
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-11T14:22:08.000000Z',
          updatedOn: '2026-04-11T14:22:08.000000Z',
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

  it('should Test createCancel', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: CancelCreateRequest = {
      metadata: {
        orderId: 'ORD-987',
      },
    };

    const response = await makeApiCall(
      () => controller.createCancel(storeId, chargeId, idempotencyKey, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Cancel = {
      id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      status: CancelStatus.Pending,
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

  it('should Test getCancel', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const polling = false;

    const response = await makeApiCall(
      () => controller.getCancel(storeId, chargeId, id, polling)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Cancel = {
      id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      status: CancelStatus.Successful,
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

  it('should Test updateCancel', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const body: CancelUpdateRequest = {
      metadata: {
        orderId: '12345',
      },
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateCancel(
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

    const expected: Cancel = {
      id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      chargeId: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      storeId: '76cf4a64-02bc-4cb3-9a28-74622e5928a1',
      status: CancelStatus.Successful,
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
