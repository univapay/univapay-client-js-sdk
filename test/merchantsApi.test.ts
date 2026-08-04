/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Merchant, MerchantsApi } from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('MerchantsApi', () => {
  let controller : MerchantsApi;

  beforeAll(() => {
    controller = new MerchantsApi(testClient);
  });

  it('should Test getCurrentMerchant', async () => {
    const response = await makeApiCall(() => controller.getCurrentMerchant());

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Merchant = {
      id: '11ef0000-0000-4000-8000-000000000020',
      verificationDataId: '11ef0000-0000-4000-8000-000000000021',
      name: 'Example Merchant',
      email: 'owner@example.com',
      notificationEmail: 'alerts@example.com',
      financeNotificationEmail: 'finance@example.com',
      verified: true,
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
        cardConfiguration: {
          enabled: true,
          debitEnabled: true,
          prepaidEnabled: false,
          threeDsRequired: true,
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
      createdOn: '2026-04-09T07:35:50.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
