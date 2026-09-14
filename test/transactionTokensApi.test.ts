/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CursorDirectionQuery,
  EnableTokenThreeDsRequest,
  ModeQuery,
  ThreeDsIssuerToken,
  TokenResponseCardDataThreeDsStatus,
  TransactionToken,
  TransactionTokenActiveFilter,
  TransactionTokenCreateRequest,
  TransactionTokenCreateRequestPaymentType,
  TransactionTokenCreateRequestType,
  TransactionTokenList,
  TransactionTokenListType,
  TransactionTokenMode,
  TransactionTokensApi,
  TransactionTokenType,
  TransactionTokenUpdateRequest,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('TransactionTokensApi', () => {
  let controller : TransactionTokensApi;

  beforeAll(() => {
    controller = new TransactionTokensApi(testClient);
  });

  it('should Test createTransactionToken', async () => {
    const body: TransactionTokenCreateRequest = {
      paymentType: TransactionTokenCreateRequestPaymentType.Card,
      type: TransactionTokenCreateRequestType.Recurring,
      data: {
        cardNumber: '4242424242424242',
        expMonth: '09',
        expYear: '26',
        cardholder: 'TEST TEST',
        cvv: '123',
        phoneNumber: {
          countryCode: '81',
          localNumber: '08012341234',
        },
        cvvAuthorize: {
          enabled: false,
          currency: 'JPY',
        },
        threeDs: {
          redirectEndpoint: 'https://univapay.com/redirect/index.html',
        },
      },
      email: 'test@univapay.com',
      metadata: {
        univapayPhoneNumber: '+81 08012341234',
      },
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.createTransactionToken(body, idempotencyKey)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionToken = {
      paymentType: 'card',
      data: {
        card: {
          cardholder: 'TEST TEST',
          expMonth: 9,
          expYear: 2026,
          cardBin: '424242',
          lastFour: '424242',
          brand: 'visa',
          cardType: 'credit',
          country: 'JP',
          category: 'standard',
          issuer: 'issuer',
          subBrand: 'none',
        },
        billing: {
          line1: null,
          line2: null,
          state: null,
          city: null,
          country: null,
          zip: null,
          phoneNumber: {
            countryCode: 81,
            localNumber: '08012341234',
          },
        },
        cvvAuthorize: {
          enabled: false,
          status: null,
          chargeId: null,
          credentialsId: null,
          currency: null,
        },
        cvvAuthorizeCheck: {
          status: null,
          chargeId: null,
          date: null,
        },
        threeDs: {
          enabled: true,
          status: TokenResponseCardDataThreeDsStatus.Pending,
          redirectEndpoint: 'https://univapay.com/redirect/index.html',
          exempted: false,
          error: null,
        },
      },
      id: '11f11e85-e9e9-b198-b990-c3a715943241',
      storeId: '11f0e274-1e3b-4752-9513-33d3e07ede13',
      email: 'test@test.com',
      active: true,
      mode: TransactionTokenMode.Live,
      type: TransactionTokenType.Recurring,
      usageLimit: null,
      confirmed: null,
      metadata: {
        'univapay-link-id': '11f11e85-1b45-dace-bf3d-cbcae52f65fc',
        'univapay-name': 'test',
        'univapay-phone-number': '+81 08012341234',
        'items': [
          'productName: Cherry Ice Sandwich, price: 3080, quantity: 1',
          'productName: Shipping, price: 200, quantity: 1'
        ],
        'order_no': 1,
        'note': null
      },
      createdOn: '2026-03-13T02:39:52.908468Z',
      updatedOn: '2026-03-13T02:39:52.908468Z',
      lastUsedOn: null,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listAllTransactionTokens', async () => {
    const search = 'tokyo';

    const customerId = '8a3f1b8e-2c1a-4b7a-9c2e-6f6b6f6e2b10';

    const type = TransactionTokenListType.Recurring;

    const mode = ModeQuery.Live;

    const active = TransactionTokenActiveFilter.Active;

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listAllTransactionTokens(
        search,
        customerId,
        type,
        mode,
        active,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionTokenList = {
      items: [
        {
          id: '2fe23e45-f95d-4c95-9963-739070096443',
          storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
          merchantName: 'Test Merchant',
          storeName: 'Tokyo Store',
          email: 'taro@example.com',
          paymentType: 'card',
          active: true,
          mode: 'live',
          type: 'recurring',
          createdOn: '2026-04-09T07:35:50Z',
          updatedOn: '2026-04-09T07:35:50Z',
          userData: {
            cardholderName: 'TARO YAMADA',
            email: 'taro@example.com',
          },
        },
        {
          id: '3af34f56-a06e-4d06-aa74-84a181107554',
          storeId: '8bfa615f-a7e9-47fe-9e33-3f9c47349716',
          merchantName: 'Test Merchant',
          storeName: 'Osaka Store',
          email: 'hanako@example.com',
          paymentType: 'card',
          active: true,
          mode: 'live',
          type: 'one_time',
          createdOn: '2026-04-10T10:20:11Z',
          updatedOn: '2026-04-10T10:20:11Z',
          userData: {
            cardholderName: 'HANAKO SUZUKI',
            email: 'hanako@example.com',
          },
        },
        {
          id: '4bf45e67-b17f-4e17-bb85-95b292218665',
          storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
          merchantName: 'Test Merchant',
          storeName: 'Tokyo Store',
          email: 'jiro@example.com',
          paymentType: 'card',
          active: false,
          mode: 'live',
          type: 'subscription',
          createdOn: '2026-04-11T18:05:42Z',
          updatedOn: '2026-04-12T08:31:09Z',
          userData: {
            cardholderName: 'JIRO TANAKA',
            email: 'jiro@example.com',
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

  it('should Test listStoreTransactionTokens', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const search = 'tokyo';

    const customerId = '8a3f1b8e-2c1a-4b7a-9c2e-6f6b6f6e2b10';

    const type = TransactionTokenListType.Recurring;

    const mode = ModeQuery.Live;

    const active = TransactionTokenActiveFilter.Active;

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listStoreTransactionTokens(
        storeId,
        search,
        customerId,
        type,
        mode,
        active,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionTokenList = {
      items: [
        {
          id: '2fe23e45-f95d-4c95-9963-739070096443',
          storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
          merchantName: 'Test Merchant',
          storeName: 'Tokyo Store',
          email: 'taro@example.com',
          paymentType: 'card',
          active: true,
          mode: 'live',
          type: 'recurring',
          createdOn: '2026-04-09T07:35:50Z',
          updatedOn: '2026-04-09T07:35:50Z',
          userData: {
            cardholderName: 'TARO YAMADA',
            email: 'taro@example.com',
          },
        },
        {
          id: '5cf56e78-c28a-4f28-cc96-06c303329776',
          storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
          merchantName: 'Test Merchant',
          storeName: 'Tokyo Store',
          email: 'saburo@example.com',
          paymentType: 'card',
          active: true,
          mode: 'live',
          type: 'one_time',
          createdOn: '2026-04-10T12:14:00Z',
          updatedOn: '2026-04-10T12:14:00Z',
          userData: {
            cardholderName: 'SABURO KATO',
            email: 'saburo@example.com',
          },
        },
        {
          id: '6df67e89-d39a-4039-dd07-17d414430887',
          storeId: '79e9504e-96d8-46ed-8d22-2e8b36238605',
          merchantName: 'Test Merchant',
          storeName: 'Tokyo Store',
          email: 'shiro@example.com',
          paymentType: 'card',
          active: true,
          mode: 'live',
          type: 'subscription',
          createdOn: '2026-04-11T16:48:23Z',
          updatedOn: '2026-04-11T16:48:23Z',
          userData: {
            cardholderName: 'SHIRO ITO',
            email: 'shiro@example.com',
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

  it('should Test getTransactionToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const polling = true;

    const response = await makeApiCall(
      () => controller.getTransactionToken(storeId, id, polling)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionToken = {
      paymentType: 'card',
      data: {
        card: {
          cardholder: 'TEST TEST',
          expMonth: 9,
          expYear: 2026,
          cardBin: '424242',
          lastFour: '424242',
          brand: 'visa',
          cardType: 'credit',
          country: 'JP',
          category: 'standard',
          issuer: 'issuer',
          subBrand: 'none',
        },
        billing: {
          line1: null,
          line2: null,
          state: null,
          city: null,
          country: null,
          zip: null,
          phoneNumber: {
            countryCode: 81,
            localNumber: '08012341234',
          },
        },
        cvvAuthorize: {
          enabled: false,
          status: null,
          chargeId: null,
          credentialsId: null,
          currency: null,
        },
        cvvAuthorizeCheck: {
          status: null,
          chargeId: null,
          date: null,
        },
        threeDs: {
          enabled: true,
          status: TokenResponseCardDataThreeDsStatus.Pending,
          redirectEndpoint: 'https://univapay.com/redirect/index.html',
          exempted: false,
          error: null,
        },
      },
      id: '11f11e85-e9e9-b198-b990-c3a715943241',
      storeId: '11f0e274-1e3b-4752-9513-33d3e07ede13',
      email: 'test@test.com',
      active: true,
      mode: TransactionTokenMode.Live,
      type: TransactionTokenType.Recurring,
      usageLimit: null,
      confirmed: null,
      metadata: {
        'univapay-link-id': '11f11e85-1b45-dace-bf3d-cbcae52f65fc',
        'univapay-name': 'test',
        'univapay-phone-number': '+81 08012341234',
        'items': [
          'productName: Cherry Ice Sandwich, price: 3080, quantity: 1',
          'productName: Shipping, price: 200, quantity: 1'
        ],
        'order_no': 1,
        'note': null
      },
      createdOn: '2026-03-13T02:39:52.908468Z',
      updatedOn: '2026-03-13T02:39:52.908468Z',
      lastUsedOn: null,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateTransactionToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: TransactionTokenUpdateRequest = {
      email: 'test.update@test.com',
      data: {
        cvv: '123',
        cardholder: 'TARO YAMADA',
        cardNumber: '4000020000000000',
        expMonth: 12,
        expYear: 2099,
        line1: '11111',
        line2: '222',
        state: 'Tokyo',
        city: 'テスト区一丁目',
        country: 'JP',
        zip: '1234567',
        phoneNumber: {
          countryCode: '81',
          localNumber: '08000000000',
        },
      },
    };

    const response = await makeApiCall(
      () => controller.updateTransactionToken(
        storeId,
        id,
        idempotencyKey,
        body
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionToken = {
      paymentType: 'card',
      data: {
        card: {
          cardholder: 'TEST TEST',
          expMonth: 9,
          expYear: 2026,
          cardBin: '424242',
          lastFour: '424242',
          brand: 'visa',
          cardType: 'credit',
          country: 'JP',
          category: 'standard',
          issuer: 'issuer',
          subBrand: 'none',
        },
        billing: {
          line1: null,
          line2: null,
          state: null,
          city: null,
          country: null,
          zip: null,
          phoneNumber: {
            countryCode: 81,
            localNumber: '08012341234',
          },
        },
        cvvAuthorize: {
          enabled: false,
          status: null,
          chargeId: null,
          credentialsId: null,
          currency: null,
        },
        cvvAuthorizeCheck: {
          status: null,
          chargeId: null,
          date: null,
        },
        threeDs: {
          enabled: true,
          status: TokenResponseCardDataThreeDsStatus.Pending,
          redirectEndpoint: 'https://univapay.com/redirect/index.html',
          exempted: false,
          error: null,
        },
      },
      id: '11f11e85-e9e9-b198-b990-c3a715943241',
      storeId: '11f0e274-1e3b-4752-9513-33d3e07ede13',
      email: 'test@test.com',
      active: true,
      mode: TransactionTokenMode.Live,
      type: TransactionTokenType.Recurring,
      usageLimit: null,
      confirmed: null,
      metadata: {
        'univapay-link-id': '11f11e85-1b45-dace-bf3d-cbcae52f65fc',
        'univapay-name': 'test',
        'univapay-phone-number': '+81 08012341234',
        'items': [
          'productName: Cherry Ice Sandwich, price: 3080, quantity: 1',
          'productName: Shipping, price: 200, quantity: 1'
        ],
        'order_no': 1,
        'note': null
      },
      createdOn: '2026-03-13T02:39:52.908468Z',
      updatedOn: '2026-03-13T02:39:52.908468Z',
      lastUsedOn: null,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test deleteTransactionToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.deleteTransactionToken(storeId, id)
    );

    expect(response.statusCode).toBe(204);
  });

  it('should Test enableTokenThreeDs', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: EnableTokenThreeDsRequest = {
      redirectEndpoint: 'https://univapay.com/3ds-redirect',
    };

    const response = await makeApiCall(
      () => controller.enableTokenThreeDs(storeId, id, idempotencyKey, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionToken = {
      paymentType: 'card',
      data: {
        card: {
          cardholder: 'TEST TEST',
          expMonth: 9,
          expYear: 2026,
          cardBin: '424242',
          lastFour: '424242',
          brand: 'visa',
          cardType: 'credit',
          country: 'JP',
          category: 'standard',
          issuer: 'issuer',
          subBrand: 'none',
        },
        billing: {
          line1: null,
          line2: null,
          state: null,
          city: null,
          country: null,
          zip: null,
          phoneNumber: {
            countryCode: 81,
            localNumber: '08012341234',
          },
        },
        cvvAuthorize: {
          enabled: false,
          status: null,
          chargeId: null,
          credentialsId: null,
          currency: null,
        },
        cvvAuthorizeCheck: {
          status: null,
          chargeId: null,
          date: null,
        },
        threeDs: {
          enabled: true,
          status: TokenResponseCardDataThreeDsStatus.Pending,
          redirectEndpoint: 'https://univapay.com/redirect/index.html',
          exempted: false,
          error: null,
        },
      },
      id: '11f11e85-e9e9-b198-b990-c3a715943241',
      storeId: '11f0e274-1e3b-4752-9513-33d3e07ede13',
      email: 'test@test.com',
      active: true,
      mode: TransactionTokenMode.Live,
      type: TransactionTokenType.Recurring,
      usageLimit: null,
      confirmed: null,
      metadata: {
        'univapay-link-id': '11f11e85-1b45-dace-bf3d-cbcae52f65fc',
        'univapay-name': 'test',
        'univapay-phone-number': '+81 08012341234',
        'items': [
          'productName: Cherry Ice Sandwich, price: 3080, quantity: 1',
          'productName: Shipping, price: 200, quantity: 1'
        ],
        'order_no': 1,
        'note': null
      },
      createdOn: '2026-03-13T02:39:52.908468Z',
      updatedOn: '2026-03-13T02:39:52.908468Z',
      lastUsedOn: null,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test disableTokenThreeDs', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.disableTokenThreeDs(storeId, id)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionToken = {
      paymentType: 'card',
      data: {
        card: {
          cardholder: 'TEST TEST',
          expMonth: 9,
          expYear: 2026,
          cardBin: '424242',
          lastFour: '424242',
          brand: 'visa',
          cardType: 'credit',
          country: 'JP',
          category: 'standard',
          issuer: 'issuer',
          subBrand: 'none',
        },
        billing: {
          line1: null,
          line2: null,
          state: null,
          city: null,
          country: null,
          zip: null,
          phoneNumber: {
            countryCode: 81,
            localNumber: '08012341234',
          },
        },
        cvvAuthorize: {
          enabled: false,
          status: null,
          chargeId: null,
          credentialsId: null,
          currency: null,
        },
        cvvAuthorizeCheck: {
          status: null,
          chargeId: null,
          date: null,
        },
        threeDs: {
          enabled: true,
          status: TokenResponseCardDataThreeDsStatus.Pending,
          redirectEndpoint: 'https://univapay.com/redirect/index.html',
          exempted: false,
          error: null,
        },
      },
      id: '11f11e85-e9e9-b198-b990-c3a715943241',
      storeId: '11f0e274-1e3b-4752-9513-33d3e07ede13',
      email: 'test@test.com',
      active: true,
      mode: TransactionTokenMode.Live,
      type: TransactionTokenType.Recurring,
      usageLimit: null,
      confirmed: null,
      metadata: {
        'univapay-link-id': '11f11e85-1b45-dace-bf3d-cbcae52f65fc',
        'univapay-name': 'test',
        'univapay-phone-number': '+81 08012341234',
        'items': [
          'productName: Cherry Ice Sandwich, price: 3080, quantity: 1',
          'productName: Shipping, price: 200, quantity: 1'
        ],
        'order_no': 1,
        'note': null
      },
      createdOn: '2026-03-13T02:39:52.908468Z',
      updatedOn: '2026-03-13T02:39:52.908468Z',
      lastUsedOn: null,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getTokenThreeDsIssuerToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.getTokenThreeDsIssuerToken(storeId, id)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ThreeDsIssuerToken = {
      paymentType: 'card',
      issuerToken: 'http://test.com/action',
      callMethod: 'http_post',
      contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
      payload: {
        requestData: 'example_value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
