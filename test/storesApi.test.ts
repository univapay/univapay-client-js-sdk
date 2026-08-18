/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CreateCustomerIdRequest,
  CreateCustomerIdResponse,
  CursorDirectionQuery,
  Store,
  StoreList,
  StoresApi,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('StoresApi', () => {
  let controller : StoresApi;

  beforeAll(() => {
    controller = new StoresApi(testClient);
  });

  it('should Test listStores', async () => {
    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const shortId = 'st_01hxy9p8zw4d';

    const search = 'tokyo';

    const response = await makeApiCall(
      () => controller.listStores(
        limit,
        cursor,
        cursorDirection,
        shortId,
        search
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: StoreList = {
      items: [
        {
          id: '11ef0000-0000-4000-8000-000000000022',
          name: 'Tokyo Store',
          merchantName: 'Example Merchant',
          createdOn: '2026-04-09T07:35:50.000000Z',
        },
        {
          id: '11ef0000-0000-4000-8000-000000000023',
          name: 'Osaka Store',
          merchantName: 'Example Merchant',
          createdOn: '2026-04-10T09:12:30.000000Z',
        },
        {
          id: '11ef0000-0000-4000-8000-000000000024',
          name: 'Online Store',
          merchantName: 'Example Merchant',
          createdOn: '2026-04-12T14:45:05.000000Z',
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

  it('should Test getStore', async () => {
    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(() => controller.getStore(id));

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Store = {
      id: '11ef0000-0000-4000-8000-000000000022',
      name: 'Tokyo Store',
      createdOn: '2026-04-09T07:35:50.000000Z',
      configuration: {
        percentFee: 3.6,
        country: 'JP',
        language: 'ja',
        minimumChargeAmounts: [
          {
            amount: 100,
            currency: 'JPY',
          }
        ],
        maximumChargeAmounts: [
          {
            amount: 100000,
            currency: 'JPY',
          }
        ],
        userTransactionsConfiguration: {
          enabled: true,
          notifyCustomer: true,
          notifyOnWebhookFailure: true,
        },
        recurringTokenConfiguration: {
          recurringType: 'infinite',
          chargeWaitPeriod: 'P7D',
          cardChargeCvvConfirmation: {
            enabled: false,
          },
        },
        securityConfiguration: {
          cardChargeCooldown: 'PT5M',
          subscriptionCooldown: 'PT10M',
          restrictIpAfterFailedCharge: {
            enabled: true,
            count: 5,
            cooldown: 'PT1H',
          },
          refundPercentLimit: 100,
          confirmationRequired: false,
          minRefundThreshold: 100,
          limitRefundBySales: {
            enabled: true,
            period: 'monthly',
            rollingWindow: true,
          },
        },
        installmentsConfiguration: {
          enabled: true,
          cardProcessor: {
            revolving: true,
            fixedCycle: true,
          },
          supportedPaymentTypes: [
            'card'
          ],
          minChargeAmount: {
            amount: 3000,
            currency: 'JPY',
          },
          maxPayoutPeriod: 'P12M',
          onlyWithProcessor: true,
        },
        cardBrandPercentFees: {
          visa: 3.6,
          mastercard: 3.6,
          jcb: 3.8,
        },
        cardConfiguration: {
          enabled: true,
          debitEnabled: true,
          prepaidEnabled: false,
          threeDsRequired: true,
        },
        qrScanConfiguration: {
          enabled: true,
          forbiddenQrScanGateways: [
            'wechat'
          ],
        },
        convenienceConfiguration: {
          enabled: true,
          expiration: 'P3D',
        },
        paidyConfiguration: {
          enabled: false,
        },
        onlineConfiguration: {
          enabled: true,
        },
        bankTransferConfiguration: {
          enabled: true,
          matchAmount: true,
          expiration: 'P7D',
        },
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createCustomerId', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const body: CreateCustomerIdRequest = {
      customerId: 'local-customer-1902',
    };

    const response = await makeApiCall(
      () => controller.createCustomerId(storeId, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CreateCustomerIdResponse = {
      customerId: '8a3f1b8e-2c1a-4b7a-9c2e-6f6b6f6e2b10',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
