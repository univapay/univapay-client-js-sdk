/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  BankTransferPaymentStatus,
  CursorDirectionQuery,
  TransactionHistoryApi,
  TransactionHistoryChargeType,
  TransactionHistoryList,
  TransactionHistoryMode,
  TransactionHistoryPaymentType,
  TransactionHistoryRefundReason,
  TransactionHistoryRefundStatus,
  TransactionHistoryServiceProvider,
  TransactionHistoryStatus,
  TransactionHistoryType,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('TransactionHistoryApi', () => {
  let controller : TransactionHistoryApi;

  beforeAll(() => {
    controller = new TransactionHistoryApi(testClient);
  });

  it('should Test listTransactionHistory', async () => {
    const mode = TransactionHistoryMode.Test;

    const shortId = '8bfc29';

    const from = '2026-04-01T00:00:00Z';

    const to = '2026-04-30T23:59:59.999Z';

    const status = TransactionHistoryStatus.Successful;

    const type = TransactionHistoryType.Charge;

    const search = 'Taro Yamada';

    const email = 'user@example.com';

    const id = '11ef0000-0000-4000-8000-000000000070';

    const metadata = 'order_id: 12345';

    const cardExp = '2026-04';

    const cardLastFour = '4242';

    const cardholder = 'TARO YAMADA';

    const cardBrand: string[] = ['visa'];

    const brand: string[] = ['visa'];

    const brands: string[] = ['visa', 'jcb'];

    const currency = 'JPY';

    const serviceProvider = TransactionHistoryServiceProvider.Credit;

    const serviceProviders: TransactionHistoryServiceProvider[] = [TransactionHistoryServiceProvider.Credit, TransactionHistoryServiceProvider.Paidy];

    const gatewayTransactionId = 'gw-txn-00123456';

    const bankTransferPaymentStatuses: BankTransferPaymentStatus[] = [BankTransferPaymentStatus.Exact];

    const bankTransferLatestDepositDateFrom = '2026-04-01T00:00:00Z';

    const bankTransferLatestDepositDateTo = '2026-04-30T23:59:59.999Z';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listTransactionHistory(
        mode,
        shortId,
        from,
        to,
        status,
        type,
        search,
        email,
        id,
        metadata,
        cardExp,
        cardLastFour,
        cardholder,
        cardBrand,
        brand,
        brands,
        currency,
        serviceProvider,
        serviceProviders,
        gatewayTransactionId,
        bankTransferPaymentStatuses,
        bankTransferLatestDepositDateFrom,
        bankTransferLatestDepositDateTo,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionHistoryList = {
      items: [
        {
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          resourceId: '11ef0000-0000-4000-8000-000000000070',
          chargeId: null,
          amount: 1000,
          currency: 'JPY',
          amountFormatted: 1000,
          type: TransactionHistoryType.Charge,
          status: TransactionHistoryStatus.Successful,
          metadata: {
          },
          createdOn: '2024-05-01T12:34:56.789Z',
          mode: TransactionHistoryMode.Test,
          merchantName: 'Test merchant',
          storeName: 'Test store',
          paymentType: TransactionHistoryPaymentType.Card,
          userData: {
            type: TransactionHistoryType.Charge,
            cardholderName: 'Some Guy',
            cardholderEmailAddress: 'test4@univapay.com',
            brand: 'visa',
            gateway: 'test',
            serviceProvider: TransactionHistoryServiceProvider.Credit,
            refunds: [
              {
                refundId: '11ef0000-0000-4000-8000-000000000010',
                amount: 500,
                currency: 'JPY',
                amountFormatted: 500,
                status: TransactionHistoryRefundStatus.Successful,
              }
            ],
          },
          bankTransferPaymentStatus: null,
          bankTransferLatestDepositDate: null,
          mcpTokenId: null,
          chargeType: TransactionHistoryChargeType.Normal,
        },
        {
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          resourceId: '11ef0000-0000-4000-8000-000000000010',
          chargeId: '11ef0000-0000-4000-8000-000000000070',
          amount: 500,
          currency: 'JPY',
          amountFormatted: 500,
          type: TransactionHistoryType.Refund,
          status: TransactionHistoryStatus.Successful,
          metadata: {
          },
          createdOn: '2024-05-01T13:00:00.000000Z',
          mode: TransactionHistoryMode.Test,
          merchantName: 'Test merchant',
          storeName: 'Test store',
          paymentType: TransactionHistoryPaymentType.Card,
          userData: {
            type: TransactionHistoryType.Refund,
            reason: TransactionHistoryRefundReason.CustomerRequest,
          },
          bankTransferPaymentStatus: null,
          bankTransferLatestDepositDate: null,
          mcpTokenId: null,
          chargeType: null,
        }
      ],
      hasMore: false,
      totalHits: 2,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listStoreTransactionHistory', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const mode = TransactionHistoryMode.Test;

    const shortId = '8bfc29';

    const from = '2026-04-01T00:00:00Z';

    const to = '2026-04-30T23:59:59.999Z';

    const status = TransactionHistoryStatus.Successful;

    const type = TransactionHistoryType.Charge;

    const search = 'Taro Yamada';

    const email = 'user@example.com';

    const id = '11ef0000-0000-4000-8000-000000000070';

    const metadata = 'order_id: 12345';

    const cardExp = '2026-04';

    const cardLastFour = '4242';

    const cardholder = 'TARO YAMADA';

    const cardBrand: string[] = ['visa'];

    const brand: string[] = ['visa'];

    const brands: string[] = ['visa', 'jcb'];

    const currency = 'JPY';

    const serviceProvider = TransactionHistoryServiceProvider.Credit;

    const serviceProviders: TransactionHistoryServiceProvider[] = [TransactionHistoryServiceProvider.Credit, TransactionHistoryServiceProvider.Paidy];

    const gatewayTransactionId = 'gw-txn-00123456';

    const bankTransferPaymentStatuses: BankTransferPaymentStatus[] = [BankTransferPaymentStatus.Exact];

    const bankTransferLatestDepositDateFrom = '2026-04-01T00:00:00Z';

    const bankTransferLatestDepositDateTo = '2026-04-30T23:59:59.999Z';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const response = await makeApiCall(
      () => controller.listStoreTransactionHistory(
        storeId,
        mode,
        shortId,
        from,
        to,
        status,
        type,
        search,
        email,
        id,
        metadata,
        cardExp,
        cardLastFour,
        cardholder,
        cardBrand,
        brand,
        brands,
        currency,
        serviceProvider,
        serviceProviders,
        gatewayTransactionId,
        bankTransferPaymentStatuses,
        bankTransferLatestDepositDateFrom,
        bankTransferLatestDepositDateTo,
        limit,
        cursor,
        cursorDirection
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransactionHistoryList = {
      items: [
        {
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          resourceId: '11ef0000-0000-4000-8000-000000000072',
          chargeId: null,
          amount: 2500,
          currency: 'JPY',
          amountFormatted: 2500,
          type: TransactionHistoryType.Charge,
          status: TransactionHistoryStatus.Awaiting,
          metadata: {
          },
          createdOn: '2024-05-03T10:00:00.000000Z',
          mode: TransactionHistoryMode.Live,
          merchantName: 'Test merchant',
          storeName: 'Test store',
          paymentType: TransactionHistoryPaymentType.BankTransfer,
          userData: {
            type: TransactionHistoryType.Charge,
            cardholderEmailAddress: 'test_bank_transfer@test.com',
            brand: 'aozora_bank',
            gateway: 'aozora_bank',
            serviceProvider: TransactionHistoryServiceProvider.BankTransfer,
            refunds: [],
          },
          bankTransferPaymentStatus: BankTransferPaymentStatus.Unpaid,
          bankTransferLatestDepositDate: null,
          mcpTokenId: null,
          chargeType: TransactionHistoryChargeType.Normal,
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
});
