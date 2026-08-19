/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Charge,
  ChargeList,
  ChargeMode,
  ChargeStatus,
  ChargeTransactionTokenType,
  CombinedPlanType,
  CursorDirectionQuery,
  PlanSettingsType,
  Subscription,
  SubscriptionCreateRequest,
  SubscriptionList,
  SubscriptionPatchPaymentRequest,
  SubscriptionPatchTokenRequest,
  SubscriptionPayment,
  SubscriptionPaymentList,
  SubscriptionPeriod,
  SubscriptionsApi,
  SubscriptionSimulationPayment,
  SubscriptionSimulationPeriod,
  SubscriptionSimulationRequest,
  SubscriptionStatus,
  SubscriptionSuspendRequest,
  SubscriptionTerminationMode,
  SubscriptionThreeDsMode,
  SubscriptionUpdateRequest,
  TransactionTokenPaymentType,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('SubscriptionsApi', () => {
  let controller : SubscriptionsApi;

  beforeAll(() => {
    controller = new SubscriptionsApi(testClient);
  });

  it('should Test createSubscription', async () => {
    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: SubscriptionCreateRequest = {
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      amount: 1000,
      currency: 'JPY',
      period: SubscriptionPeriod.Monthly,
    };

    const response = await makeApiCall(
      () => controller.createSubscription(idempotencyKey, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Subscription = {
      id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      initialAmount: 1000,
      initialAmountFormatted: 10,
      subsequentCyclesStart: null,
      scheduleSettings: {
        startOn: '2024-06-26',
        zoneId: 'Asia/Tokyo',
        preserveEndOfMonth: false,
        retryInterval: 'P7D',
        terminationMode: SubscriptionTerminationMode.Immediate,
      },
      onlyDirectCurrency: false,
      firstChargeAuthorizationOnly: false,
      status: SubscriptionStatus.Current,
      metadata: {
        orderId: 'ORD-987',
      },
      mode: ChargeMode.Live,
      createdOn: '2024-06-26T01:51:28.627023Z',
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
      },
      period: SubscriptionPeriod.Monthly,
      nextPayment: {
        id: '11ef3360-1f9a-c54a-8313-7f9847da313b',
        dueDate: '2024-07-26',
        zoneId: 'Asia/Tokyo',
        amount: 1250,
        currency: 'USD',
        amountFormatted: 12.5,
        isPaid: false,
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listAllSubscriptions', async () => {
    const search = 'order_id:12345';

    const status = SubscriptionStatus.Current;

    const mode = ChargeMode.Live;

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listAllSubscriptions(
        search,
        status,
        mode,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionList = {
      items: [
        {
          id: '11ef3410-aaaa-4bcd-8e1f-1a2b3c4d5e60',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef3413-dddd-4ef0-b142-4d5e6f809193',
          amount: 1250,
          currency: 'USD',
          amountFormatted: 12.5,
          scheduleSettings: {
            zoneId: 'Asia/Tokyo',
            retryInterval: 'P7D',
            terminationMode: SubscriptionTerminationMode.Immediate,
          },
          status: SubscriptionStatus.Current,
          mode: ChargeMode.Live,
          createdOn: '2024-06-26T01:51:28.627023Z',
          threeDs: {
            mode: SubscriptionThreeDsMode.Normal,
            redirectEndpoint: null,
            redirectId: null,
          },
          subscriptionPlan: {
            planType: PlanSettingsType.FixedCycles,
            fixedCycles: 12,
          },
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          paymentType: 'card',
          nextPaymentDate: '2024-07-26',
          userData: {
            type: 'charge',
            cardholderName: 'taro yamada',
            email: 'taro@test.com',
            brand: 'visa',
          },
        },
        {
          id: '11ef3411-bbbb-4cde-9f20-2b3c4d5e6f71',
          storeId: '22af6520-d53e-764d-9d4e-ef01b66fa6d1',
          transactionTokenId: '11ef3414-eeee-4f01-c253-5e6f80919204',
          amount: 3000,
          currency: 'JPY',
          amountFormatted: 3000,
          scheduleSettings: {
            zoneId: 'Asia/Tokyo',
            retryInterval: 'P7D',
            terminationMode: SubscriptionTerminationMode.Immediate,
          },
          status: SubscriptionStatus.Current,
          mode: ChargeMode.Live,
          createdOn: '2024-07-11T09:20:00.627023Z',
          threeDs: {
            mode: SubscriptionThreeDsMode.Normal,
            redirectEndpoint: null,
            redirectId: null,
          },
          installmentPlan: {
            planType: CombinedPlanType.FixedCycleAmount,
            fixedCycles: null,
            fixedCyclesAmount: 30000,
          },
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_Online店舗',
          paymentType: 'card',
          nextPaymentDate: '2024-08-10',
          userData: {
            type: 'charge',
            cardholderName: 'hanako suzuki',
            email: 'hanako@test.com',
            brand: 'mastercard',
          },
        },
        {
          id: '11ef3412-cccc-4def-a031-3c4d5e6f8082',
          storeId: '33af7631-e64f-875e-ae5f-f012c77fb7e2',
          transactionTokenId: '11ef3415-ffff-4012-d364-6f8091920315',
          amount: 9800,
          currency: 'JPY',
          amountFormatted: 9800,
          scheduleSettings: {
            zoneId: 'Asia/Tokyo',
            retryInterval: 'P7D',
            terminationMode: SubscriptionTerminationMode.OnNextPayment,
          },
          status: SubscriptionStatus.Suspended,
          mode: ChargeMode.Live,
          createdOn: '2024-08-15T13:05:22.627023Z',
          threeDs: {
            mode: SubscriptionThreeDsMode.Normal,
            redirectEndpoint: null,
            redirectId: null,
          },
          installmentPlan: {
            planType: CombinedPlanType.Revolving,
            fixedCycles: null,
            fixedCyclesAmount: null,
          },
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_Osaka店舗',
          paymentType: 'card',
          nextPaymentDate: '2024-09-15',
          userData: {
            type: 'charge',
            cardholderName: 'jiro tanaka',
            email: 'jiro@test.com',
            brand: 'jcb',
          },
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

  it('should Test simulateSubscriptionPlan', async () => {
    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: SubscriptionSimulationRequest = {
      amount: 1000,
      currency: 'JPY',
      paymentType: TransactionTokenPaymentType.Card,
      scheduleSettings: {
        zoneId: 'Asia/Tokyo',
      },
      period: SubscriptionSimulationPeriod.Monthly,
    };

    const response = await makeApiCall(
      () => controller.simulateSubscriptionPlan(idempotencyKey, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionSimulationPayment[] = [
      {
        dueDate: '2026-09-01',
        zoneId: 'Asia/Tokyo',
        amount: 1000,
        currency: 'JPY',
        isPaid: false,
        isLastPayment: false,
        successfulPaymentDate: null,
        terminateWithStatus: null,
        retryInterval: null,
      },
      {
        dueDate: '2026-10-01',
        zoneId: 'Asia/Tokyo',
        amount: 1000,
        currency: 'JPY',
        isPaid: false,
        isLastPayment: true,
        successfulPaymentDate: null,
        terminateWithStatus: null,
        retryInterval: null,
      }
    ];

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listStoreSubscriptions', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const search = 'order_id:12345';

    const status = SubscriptionStatus.Current;

    const mode = ChargeMode.Live;

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listStoreSubscriptions(
        storeId,
        search,
        status,
        mode,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionList = {
      items: [
        {
          id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
          amount: 1250,
          currency: 'USD',
          amountFormatted: 12.5,
          scheduleSettings: {
            zoneId: 'Asia/Tokyo',
            retryInterval: 'P7D',
            terminationMode: SubscriptionTerminationMode.Immediate,
          },
          status: SubscriptionStatus.Current,
          mode: ChargeMode.Live,
          createdOn: '2024-06-26T01:51:28.627023Z',
          threeDs: {
            mode: SubscriptionThreeDsMode.Normal,
            redirectEndpoint: null,
            redirectId: null,
          },
          subscriptionPlan: {
            planType: PlanSettingsType.FixedCycles,
            fixedCycles: 12,
          },
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          paymentType: 'card',
          nextPaymentDate: '2024-07-26',
          userData: {
            type: 'charge',
            cardholderName: 'taro yamada',
            email: 'test@test.com',
            brand: 'visa',
          },
        },
        {
          id: '11ef3401-1a2b-4c3d-8e4f-5a6b7c8d9e0f',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef3402-2b3c-4d5e-9f60-6b7c8d9e0f11',
          amount: 5000,
          currency: 'JPY',
          amountFormatted: 5000,
          scheduleSettings: {
            zoneId: 'Asia/Tokyo',
            retryInterval: 'P7D',
            terminationMode: SubscriptionTerminationMode.Immediate,
          },
          status: SubscriptionStatus.Current,
          mode: ChargeMode.Live,
          createdOn: '2024-07-01T10:00:00.627023Z',
          threeDs: {
            mode: SubscriptionThreeDsMode.Normal,
            redirectEndpoint: null,
            redirectId: null,
          },
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          paymentType: 'card',
          nextPaymentDate: '2024-08-01',
          userData: {
            type: 'charge',
            cardholderName: 'hanako suzuki',
            email: 'hanako@test.com',
            brand: 'mastercard',
          },
        },
        {
          id: '11ef3403-3c4d-5e6f-a071-7c8d9e0f1122',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef3404-4d5e-6f70-b182-8d9e0f112233',
          amount: 9800,
          currency: 'JPY',
          amountFormatted: 9800,
          scheduleSettings: {
            zoneId: 'Asia/Tokyo',
            retryInterval: 'P7D',
            terminationMode: SubscriptionTerminationMode.OnNextPayment,
          },
          status: SubscriptionStatus.Suspended,
          mode: ChargeMode.Live,
          createdOn: '2024-08-15T13:05:22.627023Z',
          threeDs: {
            mode: SubscriptionThreeDsMode.Normal,
            redirectEndpoint: null,
            redirectId: null,
          },
          installmentPlan: {
            planType: CombinedPlanType.Revolving,
            fixedCycles: null,
            fixedCyclesAmount: null,
          },
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          paymentType: 'card',
          nextPaymentDate: '2024-09-15',
          userData: {
            type: 'charge',
            cardholderName: 'jiro tanaka',
            email: 'jiro@test.com',
            brand: 'jcb',
          },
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

  it('should Test simulateStoreSubscriptionPlan', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: SubscriptionSimulationRequest = {
      amount: 1000,
      currency: 'JPY',
      paymentType: TransactionTokenPaymentType.Card,
      scheduleSettings: {
        zoneId: 'Asia/Tokyo',
      },
      period: SubscriptionSimulationPeriod.Monthly,
    };

    const response = await makeApiCall(
      () => controller.simulateStoreSubscriptionPlan(
        storeId,
        idempotencyKey,
        body
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionSimulationPayment[] = [
      {
        dueDate: '2026-09-01',
        zoneId: 'Asia/Tokyo',
        amount: 1000,
        currency: 'JPY',
        isPaid: false,
        isLastPayment: false,
        successfulPaymentDate: null,
        terminateWithStatus: null,
        retryInterval: null,
      },
      {
        dueDate: '2026-10-01',
        zoneId: 'Asia/Tokyo',
        amount: 1000,
        currency: 'JPY',
        isPaid: false,
        isLastPayment: true,
        successfulPaymentDate: null,
        terminateWithStatus: null,
        retryInterval: null,
      }
    ];

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getSubscription', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = '11ef335e-9aa5-c54a-8313-7f9847da313a';

    const polling = true;

    const response = await makeApiCall(
      () => controller.getSubscription(storeId, id, polling)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Subscription = {
      id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      initialAmount: null,
      initialAmountFormatted: null,
      subsequentCyclesStart: null,
      scheduleSettings: {
        startOn: '2024-07-01',
        zoneId: 'Asia/Tokyo',
        preserveEndOfMonth: false,
        retryInterval: 'P7D',
        terminationMode: SubscriptionTerminationMode.Immediate,
      },
      onlyDirectCurrency: false,
      firstChargeCaptureAfter: null,
      firstChargeAuthorizationOnly: false,
      status: SubscriptionStatus.Current,
      metadata: {
        orderId: '12345',
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-26T01:51:28.627023Z',
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
      },
      period: SubscriptionPeriod.Monthly,
      nextPayment: {
        id: '11ef335e-9ae2-8322-8e79-e7ba4b56234e',
        dueDate: '2024-07-26',
        zoneId: 'Asia/Tokyo',
        amount: 1250,
        currency: 'USD',
        amountFormatted: 12.5,
        isPaid: false,
        isLastPayment: false,
        createdOn: '2024-06-26T01:51:29.025129Z',
        updatedOn: '2024-06-26T01:51:29.025129Z',
        retryDate: null,
      },
      cyclesLeft: 5,
      subscriptionPlan: {
        planType: PlanSettingsType.FixedCycles,
        fixedCycles: 12,
      },
      amountLeft: 6250,
      amountLeftFormatted: 62.5,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateSubscription', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: SubscriptionUpdateRequest = {
      metadata: {
        orderId: '12345',
      },
      scheduleSettings: {
        terminationMode: SubscriptionTerminationMode.OnNextPayment,
      },
    };

    const response = await makeApiCall(
      () => controller.updateSubscription(storeId, id, idempotencyKey, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Subscription = {
      id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef3362-3700-c54a-9baa-6f7e6527c9d9',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      initialAmount: null,
      initialAmountFormatted: null,
      subsequentCyclesStart: null,
      scheduleSettings: {
        startOn: '2024-07-01',
        zoneId: 'Asia/Tokyo',
        preserveEndOfMonth: false,
        retryInterval: 'P7D',
        terminationMode: SubscriptionTerminationMode.OnNextPayment,
      },
      onlyDirectCurrency: false,
      firstChargeCaptureAfter: null,
      firstChargeAuthorizationOnly: false,
      status: SubscriptionStatus.Current,
      metadata: {
        orderId: '12345',
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-26T01:51:28.627023Z',
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
      },
      period: SubscriptionPeriod.Monthly,
      nextPayment: {
        id: '11ef335e-9ae2-8322-8e79-e7ba4b56234e',
        dueDate: '2030-01-01',
        zoneId: 'Asia/Tokyo',
        amount: 1250,
        currency: 'USD',
        amountFormatted: 12.5,
        isPaid: false,
        isLastPayment: false,
        createdOn: '2024-06-26T01:51:29.025129Z',
        updatedOn: '2024-06-26T01:51:29.025129Z',
        retryDate: null,
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test cancelSubscription', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.cancelSubscription(storeId, id)
    );

    expect(response.statusCode).toBe(204);
  });

  it('should Test listSubscriptionPayments', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '25d0fb2c-18ef-11e7-9dd3-db8fb7b820e7';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listSubscriptionPayments(
        storeId,
        subscriptionId,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionPaymentList = {
      items: [
        {
          id: '11e89a0a-8cee-d660-b984-3fcaaed46e7c',
          dueDate: '2018-08-21',
          zoneId: 'Asia/Tokyo',
          amount: 10000,
          currency: 'JPY',
          amountFormatted: 10000,
          isPaid: false,
          isLastPayment: false,
          createdOn: '2018-08-07T06:24:33.961256Z',
          updatedOn: '2018-08-07T06:24:33.961256Z',
        },
        {
          id: '11e89a0a-8cc5-2662-9460-2b14b1a601ba',
          dueDate: '2018-08-07',
          zoneId: 'Asia/Tokyo',
          amount: 1000,
          currency: 'JPY',
          amountFormatted: 1000,
          isPaid: true,
          isLastPayment: false,
          createdOn: '2018-08-07T06:24:33.646223Z',
          updatedOn: '2018-08-07T06:24:33.887760Z',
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

  it('should Test getSubscriptionPayment', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '25d0fb2c-18ef-11e7-9dd3-db8fb7b820e7';

    const paymentId = '11e89a0a-8cee-d660-b984-3fcaaed46e7c';

    const response = await makeApiCall(
      () => controller.getSubscriptionPayment(
        storeId,
        subscriptionId,
        paymentId
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionPayment = {
      id: '11e89a0a-8cee-d660-b984-3fcaaed46e7c',
      dueDate: '2018-08-21',
      zoneId: 'Asia/Tokyo',
      amount: 10000,
      currency: 'JPY',
      amountFormatted: 10000,
      isPaid: false,
      isLastPayment: false,
      createdOn: '2018-08-07T06:24:33.961256Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateSubscriptionPayment', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '25d0fb2c-18ef-11e7-9dd3-db8fb7b820e7';

    const paymentId = '11e89a0a-8cee-d660-b984-3fcaaed46e7c';

    const body: SubscriptionPatchPaymentRequest = {
      dueDate: '2026-09-01',
      isPaid: false,
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateSubscriptionPayment(
        storeId,
        subscriptionId,
        paymentId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SubscriptionPayment = {
      id: '11e89a0a-8cee-d660-b984-3fcaaed46e7c',
      dueDate: '2026-09-01',
      zoneId: 'Asia/Tokyo',
      amount: 10000,
      currency: 'JPY',
      amountFormatted: 10000,
      isPaid: false,
      isLastPayment: false,
      createdOn: '2018-08-07T06:24:33.961256Z',
      updatedOn: '2026-04-22T06:00:00.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getSubscriptionLatestCharge', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '25d0fb2c-18ef-11e7-9dd3-db8fb7b820e7';

    const response = await makeApiCall(
      () => controller.getSubscriptionLatestCharge(storeId, subscriptionId)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Charge = {
      id: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      transactionTokenType: ChargeTransactionTokenType.Recurring,
      subscriptionId: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      requestedAmount: 1250,
      requestedCurrency: 'USD',
      requestedAmountFormatted: 12.5,
      chargedAmount: 1250,
      chargedCurrency: 'USD',
      chargedAmountFormatted: 12.5,
      onlyDirectCurrency: false,
      status: ChargeStatus.Successful,
      error: null,
      mode: ChargeMode.Test,
      createdOn: '2024-06-26T01:51:30.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listSubscriptionCharges', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '25d0fb2c-18ef-11e7-9dd3-db8fb7b820e7';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listSubscriptionCharges(
        merchantId,
        storeId,
        subscriptionId,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ChargeList = {
      items: [
        {
          id: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
          transactionTokenType: ChargeTransactionTokenType.Recurring,
          subscriptionId: '11ef335e-9aa5-c54a-8313-7f9847da313a',
          requestedAmount: 1250,
          requestedCurrency: 'USD',
          requestedAmountFormatted: 12.5,
          chargedAmount: 1250,
          chargedCurrency: 'USD',
          chargedAmountFormatted: 12.5,
          onlyDirectCurrency: false,
          status: ChargeStatus.Successful,
          error: {
          },
          mode: ChargeMode.Test,
          createdOn: '2024-06-26T01:51:30.000000Z',
        }
      ],
      hasMore: false,
      totalHits: 1,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listChargesForSubscriptionPayment', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '25d0fb2c-18ef-11e7-9dd3-db8fb7b820e7';

    const paymentId = '11e89a0a-8cee-d660-b984-3fcaaed46e7c';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listChargesForSubscriptionPayment(
        storeId,
        subscriptionId,
        paymentId,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ChargeList = {
      items: [
        {
          id: '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
          transactionTokenType: ChargeTransactionTokenType.Recurring,
          subscriptionId: '11ef335e-9aa5-c54a-8313-7f9847da313a',
          requestedAmount: 1250,
          requestedCurrency: 'USD',
          requestedAmountFormatted: 12.5,
          chargedAmount: 1250,
          chargedCurrency: 'USD',
          chargedAmountFormatted: 12.5,
          onlyDirectCurrency: false,
          status: ChargeStatus.Successful,
          error: {
          },
          mode: ChargeMode.Test,
          createdOn: '2024-06-26T01:51:30.000000Z',
        }
      ],
      hasMore: false,
      totalHits: 1,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test suspendSubscription', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '11ef335e-9aa5-c54a-8313-7f9847da313a';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: SubscriptionSuspendRequest = {
      scheduleSettings: {
        terminationMode: SubscriptionTerminationMode.OnNextPayment,
      },
    };

    const response = await makeApiCall(
      () => controller.suspendSubscription(
        storeId,
        subscriptionId,
        idempotencyKey,
        body
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Subscription = {
      id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      scheduleSettings: {
        startOn: '2024-07-01',
        zoneId: 'Asia/Tokyo',
        preserveEndOfMonth: false,
        retryInterval: 'P7D',
        terminationMode: SubscriptionTerminationMode.OnNextPayment,
      },
      status: SubscriptionStatus.Suspended,
      mode: ChargeMode.Test,
      createdOn: '2024-06-26T01:51:28.627023Z',
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
      },
      period: SubscriptionPeriod.Monthly,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test unsuspendSubscription', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '11ef335e-9aa5-c54a-8313-7f9847da313a';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.unsuspendSubscription(
        storeId,
        subscriptionId,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Subscription = {
      id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      scheduleSettings: {
        startOn: '2024-07-01',
        zoneId: 'Asia/Tokyo',
        preserveEndOfMonth: false,
        retryInterval: 'P7D',
        terminationMode: SubscriptionTerminationMode.Immediate,
      },
      status: SubscriptionStatus.Unpaid,
      mode: ChargeMode.Test,
      createdOn: '2024-06-26T01:51:28.627023Z',
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
      },
      period: SubscriptionPeriod.Monthly,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateSubscriptionToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const subscriptionId = '11ef335e-9aa5-c54a-8313-7f9847da313a';

    const body: SubscriptionPatchTokenRequest = {
      transactionTokenId: '11ef3362-3700-c54a-9baa-6f7e6527c9d9',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateSubscriptionToken(
        storeId,
        subscriptionId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Subscription = {
      id: '11ef335e-9aa5-c54a-8313-7f9847da313a',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef3362-3700-c54a-9baa-6f7e6527c9d9',
      amount: 1250,
      currency: 'USD',
      amountFormatted: 12.5,
      scheduleSettings: {
        startOn: '2024-07-01',
        zoneId: 'Asia/Tokyo',
        preserveEndOfMonth: false,
        retryInterval: 'P7D',
        terminationMode: SubscriptionTerminationMode.Immediate,
      },
      status: SubscriptionStatus.Current,
      mode: ChargeMode.Test,
      createdOn: '2024-06-26T01:51:28.627023Z',
      threeDs: {
        mode: SubscriptionThreeDsMode.Normal,
        redirectEndpoint: null,
        redirectId: null,
      },
      period: SubscriptionPeriod.Monthly,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
